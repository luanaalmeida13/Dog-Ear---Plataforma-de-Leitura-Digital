using Microsoft.AspNetCore.Mvc;
using CATALOGO_BE.Models;
using CATALOGO_BE.Models.DTO;
using CATALOGO_BE.Services;
using CATALOGO_BE.Utils;

namespace CATALOGO_BE.Controllers
{
    [Route("api/[controller]")]
    [ApiController]
    public class PublishersController : ControllerBase
    {
        private PublisherService _service;

        public PublishersController(CatalogContext context)
        {
            _service = new PublisherService(context);
        }

        // GET: api/Publishers
        [HttpGet]
        public async Task<ActionResult<IEnumerable<Publisher2listing_dto>>> GetPublishers()
        {
            return await _service.GetPublishers();
        }

        // GET: api/Publishers/1
        // GET: api/Publishers/501100008
        [HttpGet("{value}")]
        public async Task<ActionResult<Publisher2detail_dto>> GetPublisherByValue(string value)
        {
            try
            {
                var thePublisher = await _service.GetPublisherByValue(value);
                return Ok(thePublisher);
            }
            catch (NotFoundException e)
            {
                return NotFound(e.Message);
            }
        }

        // POST: api/Publishers  (US007 - registar)
        [HttpPost]
        public async Task<ActionResult<Publisher2detail_dto>> PostPublisher(Publisher2create_dto publisher)
        {
            try
            {
                Publisher2detail_dto thePublisher = await _service.CreateNewPublisher(publisher);
                return CreatedAtAction(nameof(GetPublisherByValue), new { value = thePublisher.PublisherId }, thePublisher);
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
    }
}