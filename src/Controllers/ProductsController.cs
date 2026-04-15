using CafeProject.Model;
using CafeProject.Services;
using Microsoft.AspNetCore.Mvc;

namespace CafeProject.Controllers
{
    [ApiController]
    [Route("api/[controller]")]
    public class ProductsController : ControllerBase
    {
        private readonly ProductService _service;

        public ProductsController(ProductService service)
        {
            _service = service;
        }

        [HttpGet]
        public async Task<IActionResult> Get()
        {
            return Ok(await _service.GetAll());
        }

        [HttpPost]
        public async Task<IActionResult> Create(Product p)
        {
            await _service.Create(p);
            return Ok();
        }
    }
}
