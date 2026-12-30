using Microsoft.AspNetCore.Mvc;
using CATALOGO_BE.Models;
using CATALOGO_BE.Models.DTO;
using CATALOGO_BE.Services;
using CATALOGO_BE.Utils;

namespace CATALOGO_BE.Controllers
{
    [Route("api/[controller]")]
    [ApiController]
    public class PublicationsController : ControllerBase
    {
        private PublicationService _service;

        public PublicationsController(CatalogContext context, IHttpClientFactory httpClientFactory)
        {
            _service = new PublicationService(context, httpClientFactory.CreateClient("LeituraBE"));
        }

        // GET: api/Publications
        [HttpGet]
        public async Task<ActionResult<IEnumerable<Publication2listing_dto>>> GetPublications()
        {
            return await _service.GetPublications();
        }

        // GET: api/Publications/1
        [HttpGet("{id}")]
        public async Task<ActionResult<Publication2detail_dto>> GetPublicationById(long id)
        {
            try
            {
                var thePublication = await _service.GetPublicationById(id);
                return Ok(thePublication);
            }
            catch (NotFoundException e)
            {
                return NotFound(e.Message);
            }
        }

        // GET: api/Publications/publisher/1  (US011 - listar as publicações de uma editora)
        [HttpGet("publisher/{publisherId}")]
        public async Task<ActionResult<IEnumerable<Publication2listing_dto>>> GetPublicationsByPublisher(long publisherId)
        {
            try
            {
                var publicationsList = await _service.GetPublicationsByPublisher(publisherId);
                return Ok(publicationsList);
            }
            catch (NotFoundException e)
            {
                return NotFound(e.Message);
            }
        }

        // GET: api/Publications/publisher/1/status/rejected  (US011 - filtrar por estado)
        [HttpGet("publisher/{publisherId}/status/{status}")]
        public async Task<ActionResult<IEnumerable<Publication2listing_dto>>> GetPublicationsByPublisherAndStatus(long publisherId, string status)
        {
            try
            {
                var publicationsList = await _service.GetPublicationsByPublisherAndStatus(publisherId, status);
                return Ok(publicationsList);
            }
            catch (NotFoundException e)
            {
                return NotFound(e.Message);
            }
            catch (BadRequestException e)
            {
                return BadRequest(e.Message);
            }
        }

        // POST: api/Publications  (US010 - submeter)
        [HttpPost]
        public async Task<ActionResult<Publication2detail_dto>> PostPublication(Publication2create_dto publication)
        {
            try
            {
                Publication2detail_dto thePublication = await _service.CreateNewPublication(publication);
                return CreatedAtAction(nameof(GetPublicationById), new { id = thePublication.PublicationId }, thePublication);
            }
            catch (BadRequestException e)
            {
                return BadRequest(e.Message);
            }
            catch (NotFoundException e)
            {
                return NotFound(e.Message);
            }
            catch (ConflictException e)
            {
                return Conflict(e.Message);
            }
        }

        // PUT: api/Publications/1/resubmit  (US012 - corrigir e voltar a submeter uma publicação rejeitada)
        [HttpPut("{id}/resubmit")]
        public async Task<ActionResult<Publication2detail_dto>> PutPublication(long id, Publication2update_dto info)
        {
            try
            {
                var thePublication = await _service.ResubmitPublication(id, info);
                return Ok(thePublication);
            }
            catch (NotFoundException e)
            {
                return NotFound(e.Message);
            }
            catch (BadRequestException e)
            {
                return BadRequest(e.Message);
            }
            catch (ForbiddenException e)
            {
                return StatusCode(StatusCodes.Status403Forbidden, e.Message);
            }
            catch (ConflictException e)
            {
                return Conflict(e.Message);
            }
        }

        // POST: api/Publications/1/metadata-request  (US013 - pedir alteração de metadados)
        [HttpPost("{id}/metadata-request")]
        public async Task<IActionResult> RequestMetadataUpdate(long id, PublicationUpdate_dto info)
        {
            try
            {
                await _service.RequestMetadataUpdate(id, info);
                return Ok(new { message = "Pedido de alteração submetido com sucesso." });
            }
            catch (NotFoundException e)
            {
                return NotFound(e.Message);
            }
            catch (BadRequestException e)
            {
                return BadRequest(e.Message);
            }
            catch (ConflictException e)
            {
                return Conflict(e.Message);
            }
        }

        // PATCH: api/Publications/1/approve  (US016 - aprovar uma publicação submetida)
        [HttpPatch("{id}/approve")]
        public async Task<ActionResult<Publication2detail_dto>> ApprovePublication(long id, Publication2approve_dto info)
        {
            try
            {
                var thePublication = await _service.ApprovePublication(id, info);
                return Ok(thePublication);
            }
            catch (NotFoundException e)
            {
                return NotFound(e.Message);
            }
            catch (BadRequestException e)
            {
                return BadRequest(e.Message);
            }
        }

        // PATCH: api/Publications/1/reject  (US016 - rejeitar uma publicação submetida)
        [HttpPatch("{id}/reject")]
        public async Task<ActionResult<Publication2detail_dto>> RejectPublication(long id, Publication2reject_dto info)
        {
            try
            {
                var thePublication = await _service.RejectPublication(id, info);
                return Ok(thePublication);
            }
            catch (NotFoundException e)
            {
                return NotFound(e.Message);
            }
            catch (BadRequestException e)
            {
                return BadRequest(e.Message);
            }
        }

        // PATCH: api/Publications/metadata-request/1/approve  (US016 - aprovar um pedido de alteração)
        [HttpPatch("metadata-request/{requestId}/approve")]
        public async Task<ActionResult<PublicationChangeRequest2detail_dto>> ApproveChangeRequest(int requestId, Publication2approve_dto info)
        {
            try
            {
                var theRequest = await _service.ApproveChangeRequest(requestId, info);
                return Ok(theRequest);
            }
            catch (NotFoundException e)
            {
                return NotFound(e.Message);
            }
            catch (BadRequestException e)
            {
                return BadRequest(e.Message);
            }
        }

        // PATCH: api/Publications/metadata-request/1/reject  (US016 - rejeitar um pedido de alteração)
        [HttpPatch("metadata-request/{requestId}/reject")]
        public async Task<ActionResult<PublicationChangeRequest2detail_dto>> RejectChangeRequest(int requestId, Publication2reject_dto info)
        {
            try
            {
                var theRequest = await _service.RejectChangeRequest(requestId, info);
                return Ok(theRequest);
            }
            catch (NotFoundException e)
            {
                return NotFound(e.Message);
            }
            catch (BadRequestException e)
            {
                return BadRequest(e.Message);
            }
        }
        
        // PATCH: api/Publications/1/retire  (US014 - retirar; US036 - só se não estiver em nenhuma biblioteca)
        [HttpPatch("{id}/retire")]
        public async Task<IActionResult> RetirePublication(int id)
        {
            try
            {
                await _service.RetirePublicationAsync(id);
                return Ok(new { message = "Publicação retirada do catálogo com sucesso." });
            }
            catch (NotFoundException e)
            {
                return NotFound(e.Message);
            }
            catch (ConflictException e)
            {
                return Conflict(e.Message);
            }
            catch (BadGatewayException e)
            {
                return StatusCode(StatusCodes.Status502BadGateway, e.Message);
            }
            catch (ServiceUnavailableException e)
            {
                return StatusCode(StatusCodes.Status503ServiceUnavailable, e.Message);
            }
        }
    
    // GET api/publications/curator/pending-tasks
        [HttpGet("curator/pending-tasks")]
        public async Task<IActionResult> GetPendingTasks()
        {
         var tasks = await _service.GetCuratorPendingTasksAsync();
        return Ok(tasks);
        }

    }
}