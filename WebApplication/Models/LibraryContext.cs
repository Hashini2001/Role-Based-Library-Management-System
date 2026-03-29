using System;
using System.Collections.Generic;
using System.Linq;
using System.Web;
using System.Data.Entity;

namespace WebApplicationAssignment.Models
{
    public class LibraryContext : DbContext
    {
        public LibraryContext() : base("LibraryContext") { }

        public DbSet<Item> Items { get; set; }
        public DbSet<User> Users { get; set; }
    }
}