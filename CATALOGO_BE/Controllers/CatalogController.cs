using Microsoft.AspNetCore.Mvc;
using CATALOGO_BE.Models;
using CATALOGO_BE.Models.DTO;
using CATALOGO_BE.Services;
using CATALOGO_BE.Utils;

namespace CATALOGO_BE.Controllers
{
    [Route("api/[controller]")]
    [ApiController]
    public class CatalogController : ControllerBase
    {
        private CatalogService _service;

        public CatalogController(CatalogContext context, IHttpClientFactory httpClientFactory)
        {
            _service = new CatalogService(context, httpClientFactory.CreateClient("LeituraBE"));
        }

        // GET: api/Catalog  (US017 - pesquisar o catálogo, com resultados paginados)
        // GET: api/Catalog?title=cegueira&author=saramago&genre=Romance&publicationType=Ebook&language=pt&page=1&pageSize=10
        // GET: api/Catalog?readerId=6727...  (US037 - indica também se cada publicação está incluída no plano do leitor)
        [HttpGet]
        public async Task<ActionResult<CatalogPage_dto>> SearchCatalog([FromQuery] CatalogSearch_dto filters)
        {
            try
            {
                var thePage = await _service.SearchCatalog(filters);
                return Ok(thePage);
            }
            catch (BadRequestException e)
            {
                return BadRequest(e.Message);
            }
            catch (NotFoundException e)
            {
                return NotFound(e.Message);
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

        // GET: api/Catalog/1  (US017 - consultar o detalhe de uma publicação do catálogo)
        // GET: api/Catalog/1?readerId=6727...  (US037 - indica também se a publicação está incluída no plano do leitor)
        [HttpGet("{id}")]
        public async Task<ActionResult<Catalog2detail_dto>> GetCatalogPublicationById(long id, [FromQuery] string? readerId)
        {
            try
            {
                var thePublication = await _service.GetCatalogPublicationById(id, readerId);
                return Ok(thePublication);
            }
            catch (BadRequestException e)
            {
                return BadRequest(e.Message);
            }
            catch (NotFoundException e)
            {
                return NotFound(e.Message);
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
    }
}
