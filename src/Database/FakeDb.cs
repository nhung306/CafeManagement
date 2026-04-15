using CafeProject.Model;

public class FakeDb
{
    public List<User> Users { get; set; } = new()
    {
        new User { Username = "admin", Password = "123", Role = "Admin" },
        new User { Username = "staff", Password = "123", Role = "Staff" }
    };

    public List<Product> Products { get; set; } = new()
    {
        new Product { Id = 1, Name = "Coffee", Price = 30000, Stock = 100 },
        new Product { Id = 2, Name = "Milk Tea", Price = 40000, Stock = 100 }
    };

    public List<Order> Orders { get; set; } = new();
}