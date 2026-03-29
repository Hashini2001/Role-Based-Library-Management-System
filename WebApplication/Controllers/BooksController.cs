using System;
using System.Collections.Generic;
using System.Linq;
using System.Net;
using System.Net.Http;
using System.Web.Http;
using System.Web.Http.Cors;
using System.Web.Http.Results;
using WebApplicationAssignment.Models;

namespace WebApplicationAssignment.Controllers
{
    [EnableCors(origins: "*", headers: "*", methods: "*")]
    public class BooksController : ApiController
    {
        private LibraryContext db = new LibraryContext();

        /// <summary>
        /// Get a specific book by ID. Public books are accessible to all.
        /// Members can access standard categories. Rare/manuscripts are local-only.
        /// </summary>
        // GET: api/items/5
        [HttpGet]
        [Route("api/items/{id}")]
        public IHttpActionResult GetItem(int id, int userId = 0)
        {
            var item = db.Items.Find(id);
            if (item == null) 
                return NotFound();
            //Anyone can access if it's public
            if (item.IsPublic)
                return Ok(item);
            var user = db.Users.Find(userId);
            if (user == null || !user.Approved)
                return Unauthorized();
            var category = item.Category.ToLower();
            var nationality = user.Nationality.ToLower();

            if (category == "book" || category == "newspaper" || category == "government publication")
                return Ok(item);
            // Rare or Ola leaf items are for local members only
            if ((item.IsRare || category == "manuscript") && nationality == "sri lankan")
                return Ok(item);

            return Unauthorized();
        }

        /// <summary>
        /// Get all public items not rare
        /// </summary>
        [HttpGet]
        [Route("api/items")]
        public IHttpActionResult GetAllPublicItems(int page = 1 , int pageSize = 100)
        {
            if (page < 1 || pageSize <= 0)
                return BadRequest("Invalid page or page size.");
            var allowedCategories = new[] { "book", "newspaper", "government publication" };
            var query = db.Items.Where(i =>
                i.IsPublic &&
                !i.IsRare &&
                allowedCategories.Contains(i.Category.ToLower()));
            var total = query.Count();
            var items = query
                          .OrderBy(i => i.Id)
                          .Skip((page-1) * pageSize)
                          .Take(pageSize)
                          .ToList();
            return Ok(new
            {
                data = items,
                page = page,
                pageSize = pageSize,
                totalCount = total
            });
        }

        /// <summary>
        /// Add a new book. Librarians can add; only principal librarian can mark as public or rare.
        /// </summary>
        //Post: api/items
        [HttpPost]
        [Route("api/items/add")]
        public IHttpActionResult AddItem(Item item, int userId = 0)
        {
            if (item == null)
                return BadRequest("Item data is required. ");

            var user = db.Users.Find(userId);
            if (user == null || user.Role != "Librarian" && user.Role != "PrincipalLibrarian")
                return Unauthorized();

            //Only Principal Librarian can set IsPublic/IsRare
            if (user.Role != "PrincipalLibrarian")
            {
                item.IsPublic = false;
                item.IsRare = false;
            }

            //Simulate librarian-only access
            db.Items.Add(item);
            db.SaveChanges();
            return Created($"api/items/{item.Id}", item);
        }

        /// <summary>
        /// Update a book's information. Only librarians or principal librarians can update. Only principal can change rarity/public.
        /// </summary>
        // PUT: api/items/5
        [HttpPut]
        [Route("api/items/{id}")]
        public IHttpActionResult UpdateItem(int id, Item updated, int userId = 0)
        {
            var user = db.Users.Find(userId);
            if (user == null || user.Role != "Librarian" && user.Role != "PrincipalLibrarian")
                return Unauthorized();
            var item = db.Items.Find(id);
            if (item == null)
                return NotFound();
            // Simulate librarian-only update
            item.Title = updated.Title;
            item.Authors = updated.Authors;
            item.Category = updated.Category;
            item.ISBN = updated.ISBN;
            item.Price = updated.Price;
            item.Publisher = updated.Publisher;
            item.Year = updated.Year;
            // Only Principal Librarian can change public/rare status
            if (user.Role == "PrincipalLibrarian")
            {
                item.IsPublic = updated.IsPublic;
                item.IsRare = updated.IsRare;
            }
            db.SaveChanges();
            return Ok(item);
        }

        /// <summary>
        /// Delete a book. Only the principal librarian can perform this action.
        /// </summary>
        // DELETE: api/items/5
        [HttpDelete]
        [Route("api/items/{id}")]
        public IHttpActionResult DeleteItem(int id, int userId = 0)
        {
            var user = db.Users.Find(userId);
            if (user == null || user.Role != "PrincipalLibrarian")
                return Unauthorized();

            var item = db.Items.Find(id);
            if (item == null)
                return NotFound();

            db.Items.Remove(item);
            db.SaveChanges();
            return Ok(new {message = $" Item `{item.Title}` deleted."});
        }

        /// <summary>
        /// Search items by title, author, category, or year.
        /// </summary>
        // GET: api/items/search?title=abc&author=xyz&category=book
        [HttpGet]
        [Route("api/items/search")]
        public IHttpActionResult Search(string title = "", string author = "")
        {
            var query = db.Items.AsQueryable();

            if (!string.IsNullOrWhiteSpace(title))
                query = query.Where(b => b.Title.ToLower().Contains(title.Trim().ToLower()));
            if (!string.IsNullOrWhiteSpace(author))
                query = query.Where(b => b.Authors.ToLower().Contains(author.Trim().ToLower()));

            return Ok(query.ToList());
        }

        [HttpGet]
        [Route("api/items/accessible")]
        public IHttpActionResult GetAccessibleItems(int userId)
        {
            var user = db.Users.Find(userId);
            if (user == null)
                return Unauthorized();
            bool isApproved = user.Approved;
            bool isLocal = string.Equals(user.Nationality, "sri lankan", StringComparison.OrdinalIgnoreCase);
            var accessibleCategories = new HashSet<string> { "book", "newspaper", "government publication" };
            var items = db.Items.ToList().Where(item =>
            {
                var cat = item.Category.ToLower() ?? "";
                if (item.IsPublic && (!item.IsRare || isLocal)) return true;
                if (!user.Approved) return false;
                if (isLocal)
                {
                    if (accessibleCategories.Contains(cat) || cat == "manuscript" || item.IsRare)
                        return true;
                }
                if (!isLocal && accessibleCategories.Contains(cat) && !item.IsRare)
                    return true;
                return false;
            });
            return Ok(items);
        }

        /// <summary>
        /// Get all items (no filters) 
        /// </summary>
        [HttpGet]
        [Route("api/items/all")]
        public IHttpActionResult GetAllItems(int userId)
        {
            var user = db.Users.Find(userId);
            if (user == null || (user.Role != "Librarian" && user.Role != "PrincipalLibrarian"))
                return Unauthorized();

            var items = db.Items.OrderBy(i => i.Id).ToList();
            return Ok(items);
        }

    }
}
