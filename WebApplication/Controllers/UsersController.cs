using System;
using System.Collections.Generic;
using System.Linq;
using System.Net;
using System.Net.Http;
using System.Web.Http;
using System.Web.Http.Cors;
using WebApplicationAssignment.Models;

namespace WebApplicationAssignment.Controllers
{
    [EnableCors(origins: "*", headers: "*", methods: "*")]
    public class UsersController : ApiController
    {
        private LibraryContext db = new LibraryContext();

        /// <summary>
        /// Register a new user. Sri Lankans are auto-approved; foreigners require principal librarian approval.
        /// </summary>
        /// <param name="user">User object with Name, Nationality, Role (optional)</param>
        //POST: api/users/register
        [HttpPost]
        [Route("api/users/register")]
        public IHttpActionResult RegisterUser(User user)
        {
            if (user == null || string.IsNullOrWhiteSpace(user.Name) || string.IsNullOrWhiteSpace(user.Nationality))
                return BadRequest("User name and nationality are required");
            // Default to "Member" if role is not provided
            if (string.IsNullOrEmpty(user.Role))
                user.Role = "Member";
            // Foreigners require approval
            if (user.Nationality.ToLower() == "foreigner" && user.Role.ToLower() == "member")
            {
                user.Approved = false;
            }
            else
            {
                user.Approved = true;
            }
            db.Users.Add(user);
            db.SaveChanges();
            return Ok(new
            {
                user.Id,
                user.Name,
                user.Nationality,
                user.Role,
                user.Approved
            });
        }

        /// <summary>
        /// Get paginated list of all users.
        /// </summary>
        /// <param name="page">Page number (default: 1)</param>
        /// <param name="pageSize">Users per page (default: 10)</param>

        //GET: api/users
        [HttpGet]
        [Route("api/users")]
        public IHttpActionResult GetAllUsers(int page = 1, int pageSize = 100)
        {
            if (page < 1 || pageSize <= 0)
                return BadRequest("Page and pageSize must be positive numbers.");

            var totalUsers = db.Users.Count();
            var users = db.Users
                .OrderBy(u => u.Id)
                .Skip((page - 1) * pageSize)
                .Take(pageSize)
                .ToList();

            return Ok(new
            {
                data = users,
                page = page,
                pageSize = pageSize,
                totalCount = totalUsers
            });
        }

        /// <summary>
        /// Approve a foreign user by ID. Only allowed if the approverRole is 'PrincipalLibrarian'.
        /// </summary>
        /// <param name="id">User ID</param>
        /// <param name="approverRole">Role of approver (must be 'PrincipalLibrarian')</param>
        
        //POST: api/users/approve/5
        [HttpPost]
        [Route("api/users/approve/{id}")]
        public IHttpActionResult ApproveForeigner(int id, string approverRole = "")
        {
            if (approverRole.ToLower() != "principallibrarian")
                return Unauthorized();

            var user = db.Users.Find(id);
            if (user == null)
                return NotFound();

            if (user.Nationality.ToLower() != "foreigner")
                return BadRequest("Only foreigner users require approval.");

            user.Approved = true;
            db.SaveChanges();

            return Ok(new
            {
                message = $"User `{user.Name}` approved successfully.",
                user = user
            });
        }

        /// <summary>
        /// Get a user by ID.
        /// </summary>
        [HttpGet]
        [Route("api/users/{id}")]
        public IHttpActionResult GetUserById(int id)
        {
            var user = db.Users.Find(id);
            if (user == null)
                return NotFound();

            return Ok(user);
        }
    }
}
