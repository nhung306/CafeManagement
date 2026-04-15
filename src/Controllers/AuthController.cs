using CafeProject.Model;
using CafeProject.Services;
using Microsoft.AspNetCore.Mvc;

[ApiController]
[Route("api/login")]
public class AuthController : ControllerBase
{
    private readonly AuthService _service;

    public AuthController(AuthService service)
    {
        _service = service;
    }

    [HttpPost]
    public async Task<IActionResult> Login([FromBody] LoginRequest req)
    {
        var user = await _service.Login(req.Username, req.Password);

        if (user == null)
            return Unauthorized();

        return Ok(user);
    }
}