using Microsoft.AspNetCore.Authorization;
using Microsoft.AspNetCore.Mvc;
using CATALOGO_BE.Models;
using CATALOGO_BE.Models.DTO;
using CATALOGO_BE.Services;
using CATALOGO_BE.Utils;

namespace CATALOGO_BE.Controllers
{
    [Route("api/[controller]")]
    [ApiController]
    public class PublicationTypesController : ControllerBase
    {
        private PublicationTypeService _service;

        public PublicationTypesController(CatalogContext context)
        {
            _service = new PublicationTypeService(context);
        }

        // GET: api/PublicationTypes
        [HttpGet]
        public async Task<ActionResult<IEnumerable<PublicationType2listing_dto>>> GetPublicationTypes()
        {
            return await _service.GetPublicationTypes();
        }

        // GET: api/PublicationTypes/1
        // GET: api/PublicationTypes/Ebook
        [HttpGet("{value}")]
        public async Task<ActionResult<PublicationType2detail_dto>> GetPublicationTypeByValue(string value)
        {
            try
            {
                var theType = await _service.GetPublicationTypeByValue(value);
                return Ok(theType);
            }
            catch (NotFoundException e)
            {
                return NotFound(e.Message);
            }
        }

        // POST: api/PublicationTypes  (US001)
        // US056 - só o administrador autenticado pode registar tipos de publicação
        // (sem token -> 401 Unauthorized; com token de outro papel, ex.: leitor -> 403 Forbidden)
        [HttpPost]
        [Authorize(Roles = "Administrator")]
        public async Task<ActionResult<PublicationType2detail_dto>> PostPublicationType(PublicationType2create_dto publicationType)
        {
            try
            {
                PublicationType2detail_dto theType = await _service.CreateNewPublicationType(publicationType);
                return CreatedAtAction(nameof(GetPublicationTypeByValue), new { value = theType.PublicationTypeId }, theType);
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

        // PUT: api/PublicationTypes/1  (US002 - alterar)
        [HttpPut("{value}")]
        public async Task<ActionResult<PublicationType2detail_dto>> PutPublicationType(string value, PublicationType2update_dto info)
        {
            try
            {
                var theUpdatedType = await _service.UpdatePublicationType(value, info);
                return Ok(theUpdatedType);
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

        // PATCH: api/PublicationTypes/1  (US002 - inativar)
        [HttpPatch("{value}")]
        public async Task<ActionResult<PublicationType2detail_dto>> UpdatePublicationTypeStatus(string value, PublicationType2updateStatus_dto info)
        {
            try
            {
                var theUpdatedType = await _service.UpdatePublicationTypeStatus(value, info.IsActive);
                return Ok(theUpdatedType);
            }
            catch (NotFoundException e)
            {
                return NotFound(e.Message);
            }
        }
    }
}
