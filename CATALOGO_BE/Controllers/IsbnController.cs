using Microsoft.AspNetCore.Mvc;
using CATALOGO_BE.Models.DTO;
using CATALOGO_BE.Services;
using CATALOGO_BE.Utils;

namespace CATALOGO_BE.Controllers
{
    [Route("api/[controller]")]
    [ApiController]
    public class IsbnController : ControllerBase
    {
        private IsbnService _service;

        public IsbnController(IHttpClientFactory httpClientFactory)
        {
            _service = new IsbnService(httpClientFactory.CreateClient("OpenLibrary"));
        }

        // GET: api/Isbn/9780140328721
        // GET: api/Isbn/978-0-14-032872-1
        [HttpGet("{isbn}")]
        public async Task<ActionResult<IsbnMetadata_dto>> GetMetadataByIsbn(string isbn)
        {
            try
            {
                var theMetadata = await _service.GetMetadataByIsbn(isbn);
                return Ok(theMetadata);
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