using CATALOGO_BE.Models;
using CATALOGO_BE.Models.DTO;
using CATALOGO_BE.Services;
using CATALOGO_BE.Utils;
using Microsoft.AspNetCore.Mvc;

namespace CATALOGO_BE.Controllers
{
    [Route("api/[controller]")]
    [ApiController]
    public class CuratorsController : ControllerBase
    {
        private CuratorService _service;

        public CuratorsController(CatalogContext context)
        {
            _service = new CuratorService(context);
        }

        // GET: api/Curators
        [HttpGet]
        public async Task<ActionResult<IEnumerable<Curator2detail_dto>>> GetCurators()
        {
            return await _service.GetCurators();
        }

        // GET: api/Curators/1
        [HttpGet("{id}")]
        public async Task<ActionResult<Curator2detail_dto>> GetCuratorById(long id)
        {
            try
            {
                return Ok(await _service.GetCuratorById(id));
            }
            catch (NotFoundException e)
            {
                return NotFound(e.Message);
            }
        }

        // POST: api/Curators
        [HttpPost]
        public async Task<ActionResult<Curator2detail_dto>> PostCurator(Curator2create_dto curator)
        {
            try
            {
                Curator2detail_dto theCurator = await _service.CreateNewCurator(curator);
                return CreatedAtAction(nameof(GetCuratorById), new { id = theCurator.CuratorId }, theCurator);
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
