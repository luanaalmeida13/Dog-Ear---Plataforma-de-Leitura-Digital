using Microsoft.AspNetCore.Mvc;
using CATALOGO_BE.Models;
using CATALOGO_BE.Models.DTO;
using CATALOGO_BE.Services;
using CATALOGO_BE.Utils;

namespace CATALOGO_BE.Controllers
{
    [Route("api/[controller]")]
    [ApiController]
    public class AuthorsController : ControllerBase
    {
        private AuthorService _service;

        public AuthorsController(CatalogContext context)
        {
            _service = new AuthorService(context);
        }

        // GET: api/Authors
        [HttpGet]
        public async Task<ActionResult<IEnumerable<Author2listing_dto>>> GetAuthors()
        {
            return await _service.GetAuthors();
        }

        // GET: api/Authors/1
        [HttpGet("{id}")]
        public async Task<ActionResult<Author2detail_dto>> GetAuthorById(long id)
        {
            try
            {
                var theAuthor = await _service.GetAuthorById(id);
                return Ok(theAuthor);
            }
            catch (NotFoundException e)
            {
                return NotFound(e.Message);
            }
        }

        // GET: api/Authors/search/Saramago  (US008 - pesquisar)
        [HttpGet("search/{name}")]
        public async Task<ActionResult<IEnumerable<Author2listing_dto>>> SearchAuthorsByName(string name)
        {
            try
            {
                var authorsList = await _service.SearchAuthorsByName(name);
                return Ok(authorsList);
            }
            catch (BadRequestException e)
            {
                return BadRequest(e.Message);
            }
        }

        // POST: api/Authors  (US008 - registar)
        [HttpPost]
        public async Task<ActionResult<Author2detail_dto>> PostAuthor(Author2create_dto author)
        {
            try
            {
                Author2detail_dto theAuthor = await _service.CreateNewAuthor(author);
                return CreatedAtAction(nameof(GetAuthorById), new { id = theAuthor.AuthorId }, theAuthor);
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