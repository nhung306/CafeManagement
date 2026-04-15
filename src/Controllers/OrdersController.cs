using CafeProject.Model;
using CafeProject.Services;
using Microsoft.AspNetCore.Mvc;

namespace CafeProject.Controllers
{
    [ApiController]
    [Route("api/[controller]")]
    public class OrdersController : ControllerBase
    {
        private readonly OrderService _service;

        public OrdersController(OrderService service)
        {
            _service = service;
        }

        [HttpPost]
        public async Task<IActionResult> Create(Order order)
        {
            await _service.Create(order);
            return Ok();
        }
    }
}
