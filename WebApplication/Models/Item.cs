using System;
using System.Collections.Generic;
using System.Linq;
using System.Web;

namespace WebApplicationAssignment.Models
{
    public class Item
    {
        public int Id { get; set; }
        public string Category { get; set; }
        public string Title { get; set; }
        public string Authors { get; set; }
        public string ISBN { get; set; }
        public int Year { get; set; }
        public decimal Price { get; set; }
        public string Publisher { get; set; }
        public bool IsRare { get; set; }
        public bool IsPublic { get; set; }
    }
}