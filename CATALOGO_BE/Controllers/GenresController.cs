using Microsoft.AspNetCore.Mvc;
using CATALOGO_BE.Models;
using CATALOGO_BE.Models.DTO;
using CATALOGO_BE.Services;
using CATALOGO_BE.Utils;

namespace CATALOGO_BE.Controllers
{
    [Route("api/[controller]")]
    [ApiController]
    public class GenresController : ControllerBase
    {
        private GenreService _service;

        public GenresController(CatalogContext context)
        {
            _service = new GenreService(context);
        }

        // GET: api/Genres
        [HttpGet]
        public async Task<ActionResult<IEnumerable<Genre2listing_dto>>> GetGenres()
        {
            return await _service.GetGenres();
        }

        // GET: api/Genres/1
        // GET: api/Genres/Romance
        [HttpGet("{value}")]
        public async Task<ActionResult<Genre2detail_dto>> GetGenreByValue(string value)
        {
            try
            {
                var theGenre = await _service.GetGenreByValue(value);
                return Ok(theGenre);
            }
            catch (NotFoundException e)
            {
                return NotFound(e.Message);
            }
        }

        // POST: api/Genres  (US003 - registar)
        [HttpPost]
        public async Task<ActionResult<Genre2detail_dto>> PostGenre(Genre2create_dto genre)
        {
            try
            {
                Genre2detail_dto theGenre = await _service.CreateNewGenre(genre);
                return CreatedAtAction(nameof(GetGenreByValue), new { value = theGenre.GenreId }, theGenre);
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

        // PUT: api/Genres/1  (US003 - alterar)
        [HttpPut("{value}")]
        public async Task<ActionResult<Genre2detail_dto>> PutGenre(string value, Genre2update_dto info)
        {
            try
            {
                var theUpdatedGenre = await _service.UpdateGenre(value, info);
                return Ok(theUpdatedGenre);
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

        // PATCH: api/Genres/1  (US003 - inativar)
        [HttpPatch("{value}")]
        public async Task<ActionResult<Genre2detail_dto>> UpdateGenreStatus(string value, Genre2updateStatus_dto info)
        {
            try
            {
                var theUpdatedGenre = await _service.UpdateGenreStatus(value, info.IsActive);
                return Ok(theUpdatedGenre);
            }
            catch (NotFoundException e)
            {
                return NotFound(e.Message);
            }
        }

        // DELETE: api/Genres/1  (US003 - eliminar)
        [HttpDelete("{value}")]
        public async Task<IActionResult> DeleteGenre(string value)
        {
            try
            {
                await _service.DeleteGenre(value);
                return NoContent();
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
    }
}
