namespace WebApplicationAssignment.Migrations
{
    using System;
    using System.Data.Entity;
    using System.Data.Entity.Migrations;
    using System.Linq;
    using WebApplicationAssignment.Models;

    internal sealed class Configuration : DbMigrationsConfiguration<WebApplicationAssignment.Models.LibraryContext>
    {
        public Configuration()
        {
            AutomaticMigrationsEnabled = false;
        }

        protected override void Seed(WebApplicationAssignment.Models.LibraryContext context)
        {
            //  This method will be called after migrating to the latest version.

            //  You can use the DbSet<T>.AddOrUpdate() helper extension method
            //  to avoid creating duplicate seed data.
         
            // Add default users
            context.Users.AddOrUpdate(u => u.Name,
                new User { Name = "Ms. Nalini", Nationality = "Sri Lankan", Role = "PrincipalLibrarian", Approved = true },
                new User { Name = "Mr. Dias", Nationality = "Sri Lankan", Role = "Librarian", Approved = true },
                new User { Name = "Kamal Perera", Nationality = "Sri Lankan", Role = "Member", Approved = true },
                new User { Name = "John Smith", Nationality = "Foreigner", Role = "Member", Approved = false }
            );

            // Add default books and manuscripts
            context.Items.AddOrUpdate(i => i.Title,
                new Item
                {
                    Category = "Book",
                    Title = "The Mahavamsa",
                    Authors = "Mahanama Thera",
                    ISBN = "9789551000000",
                    Year = 1912,
                    Price = 0,
                    Publisher = "National Press",
                    IsPublic = true,
                    IsRare = true
                },
                new Item
                {
                    Category = "Book",
                    Title = "Modern Ceylon",
                    Authors = "D. S. Senanayake",
                    ISBN = "9789552001234",
                    Year = 1948,
                    Price = 0,
                    Publisher = "Ceylon Gov Press",
                    IsPublic = true,
                    IsRare = false
                },
                new Item
                {
                    Category = "Newspaper",
                    Title = "Daily Lanka",
                    Authors = "Editorial Board",
                    ISBN = "0000000000",
                    Year = 2023,
                    Price = 0,
                    Publisher = "Lanka News Corp",
                    IsPublic = true,
                    IsRare = false
                },
                new Item
                {
                    Category = "Government Publication",
                    Title = "Census Report 2021",
                    Authors = "Dept of Statistics",
                    ISBN = "111222333",
                    Year = 2021,
                    Price = 0,
                    Publisher = "Gov of Sri Lanka",
                    IsPublic = false,
                    IsRare = false
                },
                new Item
                {
                    Category = "Manuscript",
                    Title = "Ola Leaf Treatise on Ayurveda",
                    Authors = "Ancient Healer",
                    ISBN = "N/A",
                    Year = 1700,
                    Price = 0,
                    Publisher = "Preserved Archive",
                    IsPublic = false,
                    IsRare = true
                }
            );

            context.SaveChanges();
        }
    }
}
