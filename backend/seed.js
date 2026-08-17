const mongoose = require('mongoose');
const Product = require('./models/Product');
const User = require('./models/User');
const bcryptjs = require('bcryptjs');

const mongoURI = process.env.MONGODB_URI || 'mongodb://127.0.0.1:27017/shop';

const sampleProducts = [
  {
    name: 'Áo Thun Nam Premium',
    description: 'Áo thun nam cổ tròn, chất cotton 100%, thoáng mát và lịch sự.',
    price: 180000,
    image: 'https://images.unsplash.com/photo-1521572267360-ee0c2909d518?auto=format&fit=crop&w=800&q=80',
    category: 'Nam',
    size: ['S', 'M', 'L', 'XL', 'XXL'],
    color: ['Trắng', 'Đen', 'Xám', 'Xanh navy'],
    stock: 65
  },
  {
    name: 'Quần Jean Slim Nam',
    description: 'Quần jean nam form slim, bền đẹp, phù hợp đi làm và đi chơi.',
    price: 420000,
    image: 'https://images.unsplash.com/photo-1542272604-787c3835535d?auto=format&fit=crop&w=800&q=80',
    category: 'Nam',
    size: ['S', 'M', 'L', 'XL'],
    color: ['Xanh đậm', 'Đen'],
    stock: 38
  },
  {
    name: 'Áo Khoác Bomber Nam',
    description: 'Áo khoác bomber thời trang, giữ nhiệt tốt và phong cách mạnh mẽ.',
    price: 550000,
    image: 'https://images.unsplash.com/photo-1525966222134-fcfa99b8ae77?auto=format&fit=crop&w=800&q=80',
    category: 'Nam',
    size: ['M', 'L', 'XL', 'XXL'],
    color: ['Đen', 'Nâu', 'Xám'],
    stock: 26
  },
  {
    name: 'Áo Polo Nam Cổ Điển',
    description: 'Áo polo nam thiết kế chuẩn công sở, dễ phối đồ và thoải mái.',
    price: 260000,
    image: 'https://images.unsplash.com/photo-1586790170083-2f9ceadc732d?auto=format&fit=crop&w=800&q=80',
    category: 'Nam',
    size: ['S', 'M', 'L', 'XL'],
    color: ['Trắng', 'Xanh', 'Đỏ'],
    stock: 52
  },
  {
    name: 'Đầm Nữ Công Sở',
    description: 'Đầm nữ thanh lịch, phù hợp các sự kiện và làm việc hàng ngày.',
    price: 390000,
    image: 'https://images.unsplash.com/photo-1496747611176-843222e1e57c?auto=format&fit=crop&w=800&q=80',
    category: 'Nữ',
    size: ['XS', 'S', 'M', 'L', 'XL'],
    color: ['Hồng', 'Đen', 'Trắng', 'Xanh'],
    stock: 34
  },
  {
    name: 'Áo Sơ Mi Nữ Dáng Rộng',
    description: 'Sơ mi nữ hiện đại, thoải mái, nhẹ nhàng với nhiều tone màu.',
    price: 310000,
    image: 'https://images.unsplash.com/photo-1483985988355-763728e1935b?auto=format&fit=crop&w=800&q=80',
    category: 'Nữ',
    size: ['XS', 'S', 'M', 'L'],
    color: ['Trắng', 'Be', 'Hồng pastel'],
    stock: 44
  },
  {
    name: 'Set Váy Nữ Hè',
    description: 'Set váy nữ phong cách mùa hè năng động, dễ mặc và sành điệu.',
    price: 460000,
    image: 'https://images.unsplash.com/photo-1529139574466-a303027c1d8b?auto=format&fit=crop&w=800&q=80',
    category: 'Nữ',
    size: ['S', 'M', 'L', 'XL'],
    color: ['Đen', 'Nâu', 'Vàng'],
    stock: 29
  },
  {
    name: 'Áo Hoodie Nữ Unisex',
    description: 'Áo hoodie nữ kiểu dáng rộng, thời trang và ấm áp.',
    price: 330000,
    image: 'https://images.unsplash.com/photo-1521572163474-6864f9cf17ab?auto=format&fit=crop&w=800&q=80',
    category: 'Nữ',
    size: ['XS', 'S', 'M', 'L'],
    color: ['Xám', 'Hồng', 'Đen'],
    stock: 50
  },
  {
    name: 'Áo Thun Trẻ Em',
    description: 'Áo thun trẻ em mềm mại, dễ chịu, thiết kế đáng yêu cho bé.',
    price: 140000,
    image: 'https://images.unsplash.com/photo-1519345182560-3f2917c472ef?auto=format&fit=crop&w=800&q=80',
    category: 'Trẻ em',
    size: ['S', 'M', 'L'],
    color: ['Xanh', 'Vàng', 'Hồng', 'Đỏ'],
    stock: 72
  },
  {
    name: 'Quần Short Trẻ Em',
    description: 'Quần short trẻ em thoáng mát, tiện dụng cho mùa hè.',
    price: 120000,
    image: 'https://images.unsplash.com/photo-1515886657613-9f3515b0c78f?auto=format&fit=crop&w=800&q=80',
    category: 'Trẻ em',
    size: ['S', 'M', 'L'],
    color: ['Xanh nhạt', 'Đỏ', 'Be'],
    stock: 68
  },
  {
    name: 'Áo Hoodie Trẻ Em',
    description: 'Áo hoodie giữ ấm cho bé, bền đẹp và dễ phối cùng quần dài.',
    price: 250000,
    image: 'https://images.unsplash.com/photo-1504593811423-6dd665756598?auto=format&fit=crop&w=800&q=80',
    category: 'Trẻ em',
    size: ['S', 'M', 'L'],
    color: ['Xanh', 'Hồng', 'Vàng'],
    stock: 46
  },
  {
    name: 'Áo Len Nữ Mềm Mại',
    description: 'Áo len nữ ấm áp cho mùa lạnh, thiết kế tối giản nhưng đẹp.',
    price: 360000,
    image: 'https://images.unsplash.com/photo-1524504388940-b1c1722653e1?auto=format&fit=crop&w=800&q=80',
    category: 'Nữ',
    size: ['S', 'M', 'L', 'XL'],
    color: ['Be', 'Xám', 'Nâu'],
    stock: 33
  },
  {
    name: 'Áo Khoác Dù Nam',
    description: 'Áo khoác dù nam chống nắng, tiện lợi cho đi làm và du lịch.',
    price: 470000,
    image: 'https://images.unsplash.com/photo-1517841905240-472988babdf9?auto=format&fit=crop&w=800&q=80',
    category: 'Nam',
    size: ['M', 'L', 'XL'],
    color: ['Xanh rêu', 'Đen', 'Nâu'],
    stock: 27
  },
  {
    name: 'Váy Dáng Xò Nữ',
    description: 'Váy nữ dáng xoè trendy, phù hợp cho nhiều dịp và phong cách.',
    price: 380000,
    image: 'https://images.unsplash.com/photo-1524504388940-b1c1722653e1?auto=format&fit=crop&w=800&q=80',
    category: 'Nữ',
    size: ['XS', 'S', 'M', 'L'],
    color: ['Đỏ', 'Hồng', 'Trắng'],
    stock: 31
  },
  {
    name: 'Bộ Đồ Thể Thao Nam',
    description: 'Bộ đồ thể thao nam co giãn, thoáng mát, phù hợp đi tập.',
    price: 290000,
    image: 'https://images.unsplash.com/photo-1515886657613-9f3515b0c78f?auto=format&fit=crop&w=800&q=80',
    category: 'Nam',
    size: ['S', 'M', 'L', 'XL'],
    color: ['Đen', 'Xám', 'Xanh'],
    stock: 58
  }
];

const sampleUsers = [
  {
    name: 'Admin',
    email: 'admin@example.com',
    password: 'Admin@123',
    role: 'admin',
    phone: '0123456789',
    address: '123 Admin Street',
    city: 'TPHCM',
    postalCode: '700000'
  },
  {
    name: 'Nguyễn Văn A',
    email: 'user@example.com',
    password: 'User@123',
    role: 'user',
    phone: '0987654321',
    address: '456 Cust Street',
    city: 'Hà Nội',
    postalCode: '100000'
  }
];

async function connectWithRetry(uri, retries = 10, delay = 3000) {
  for (let i = 0; i < retries; i++) {
    try {
      await mongoose.connect(uri);
      console.log('Connected to MongoDB');
      return;
    } catch (err) {
      console.log(`MongoDB connection attempt ${i + 1}/${retries} failed: ${err.message}`);
      if (i < retries - 1) {
        console.log(`Retrying in ${delay / 1000}s...`);
        await new Promise(resolve => setTimeout(resolve, delay));
      } else {
        throw err;
      }
    }
  }
}

async function seedDatabase() {
  try {
    await connectWithRetry(mongoURI);

    // Clear existing data
    await Product.deleteMany({});
    await User.deleteMany({});

    // Hash passwords and create users
    const usersWithHashedPasswords = await Promise.all(
      sampleUsers.map(async (user) => {
        const salt = await bcryptjs.genSalt(10);
        const hashedPassword = await bcryptjs.hash(user.password, salt);
        return { ...user, password: hashedPassword };
      })
    );

    const createdUsers = await User.insertMany(usersWithHashedPasswords);
    console.log(`Created ${createdUsers.length} users`);

    const createdProducts = await Product.insertMany(sampleProducts);
    console.log(`Created ${createdProducts.length} products`);

    console.log('Database seeded successfully!');
    console.log('\nTest Credentials:');
    console.log('Admin: admin@example.com / Admin@123');
    console.log('User: user@example.com / User@123');

    await mongoose.disconnect();
    console.log('Disconnected from MongoDB');
  } catch (error) {
    console.error('Error seeding database:', error);
    await mongoose.disconnect();
    process.exit(1);
  }
}

seedDatabase();
