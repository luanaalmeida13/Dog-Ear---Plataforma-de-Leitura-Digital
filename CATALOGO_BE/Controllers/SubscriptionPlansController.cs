using Microsoft.AspNetCore.Mvc;
using CATALOGO_BE.Models;
using CATALOGO_BE.Models.DTO;
using CATALOGO_BE.Services;
using CATALOGO_BE.Utils;

namespace CATALOGO_BE.Controllers
{
    [Route("api/[controller]")]
    [ApiController]
    public class SubscriptionPlansController : ControllerBase
    {
        private SubscriptionPlanService _service;

        public SubscriptionPlansController(CatalogContext context)
        {
            _service = new SubscriptionPlanService(context);
        }

        // GET: api/SubscriptionPlans
        [HttpGet]
        public async Task<ActionResult<IEnumerable<SubscriptionPlan2listing_dto>>> GetSubscriptionPlans()
        {
            return await _service.GetSubscriptionPlans();
        }

        // GET: api/SubscriptionPlans/active  (US006)
        [HttpGet("active")]
        public async Task<ActionResult<IEnumerable<SubscriptionPlan2public_dto>>> GetActiveSubscriptionPlans()
        {
            return await _service.GetActiveSubscriptionPlans();
        }

        // GET: api/SubscriptionPlans/1
        // GET: api/SubscriptionPlans/PREMIUM-A
        [HttpGet("{value}")]
        public async Task<ActionResult<SubscriptionPlan2detail_dto>> GetSubscriptionPlanByValue(string value)
        {
            try
            {
                var thePlan = await _service.GetSubscriptionPlanByValue(value);
                return Ok(thePlan);
            }
            catch (NotFoundException e)
            {
                return NotFound(e.Message);
            }
        }

        // POST: api/SubscriptionPlans  (US004)
        [HttpPost]
        public async Task<ActionResult<SubscriptionPlan2detail_dto>> PostSubscriptionPlan(SubscriptionPlan2create_dto subscriptionPlan)
        {
            try
            {
                SubscriptionPlan2detail_dto thePlan = await _service.CreateNewSubscriptionPlan(subscriptionPlan);
                return CreatedAtAction(nameof(GetSubscriptionPlanByValue), new { value = thePlan.SubscriptionPlanId }, thePlan);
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

        // PUT: api/SubscriptionPlans/1  (US005 - alterar)
        [HttpPut("{value}")]
        public async Task<ActionResult<SubscriptionPlan2detail_dto>> PutSubscriptionPlan(string value, SubscriptionPlan2update_dto info)
        {
            try
            {
                var theUpdatedPlan = await _service.UpdateSubscriptionPlan(value, info);
                return Ok(theUpdatedPlan);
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

        // PATCH: api/SubscriptionPlans/1  (US005 - inativar)
        [HttpPatch("{value}")]
        public async Task<ActionResult<SubscriptionPlan2detail_dto>> UpdateSubscriptionPlanStatus(string value, SubscriptionPlan2updateStatus_dto info)
        {
            try
            {
                var theUpdatedPlan = await _service.UpdateSubscriptionPlanStatus(value, info.IsActive);
                return Ok(theUpdatedPlan);
            }
            catch (NotFoundException e)
            {
                return NotFound(e.Message);
            }
        }
    }
}
