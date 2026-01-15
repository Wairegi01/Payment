using Microsoft.EntityFrameworkCore;

using Payment.Models;

namespace Payment.Data
{
    public class PaymentDetailContext : DbContext
    {
        public PaymentDetailContext(DbContextOptions options) : base(options)
        {
            
        }

         public DbSet<PaymentDetail> PaymentDetails { get; set; }
            
    }
}
