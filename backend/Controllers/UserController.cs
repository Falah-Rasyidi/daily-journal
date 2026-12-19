using backend.Data;
using backend.Dtos;
using backend.Models;
using Microsoft.AspNetCore.Mvc;
using SimpleHashing.Net;

namespace backend.Controllers
{
    [ApiController]
    [Route("[controller]")]
    public class UserController(AppDbContext context) : Controller
    {
        private ISimpleHash _simpleHash = new SimpleHash();

        [HttpPost]
        [Route("login")]
        public IActionResult Login(UserLoginDto userLoginDto)
        {
            var user = context.User.FirstOrDefault(user => user.Username == userLoginDto.Username);
            if (user is null)
            {
                return NotFound(new { message = "User not found" });
            }
            else
            {
                if (!_simpleHash.Verify(userLoginDto.Password, user.PasswordHash))
                {
                    return Unauthorized(new { message = "Incorrect password" });
                }
            }

            return Ok(new { id = user.UserID });
        }

        [HttpPost]
        [Route("signup")]
        public IActionResult Signup(UserSignupDto userSignupDto)
        {
            // check if username already taken
            var user = context.User.FirstOrDefault(user => user.Username == userSignupDto.Username);
            if (user is not null)
            {
                return Conflict(new { message = "An account with this username already exists" });
            }

            var newUser = new User
            {
                Username = userSignupDto.Username,
                PasswordHash = _simpleHash.Compute(userSignupDto.Password)
            };

            context.User.Add(newUser);
            context.SaveChanges();

            return Ok(new { id = newUser.UserID });
        }

        [HttpGet]
        public IActionResult Test()
        {
            return Ok(new { message = "hello world" });
        }
    }
}
