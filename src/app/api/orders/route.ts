import { NextResponse } from 'next/server';
import connectDB from '@/lib/db';
import { Order } from '@/models/Order';
import { Account } from '@/models/Account';
import { User } from '@/models/User';
import { Transaction } from '@/models/Transaction';
import { auth } from '@/lib/auth';

export async function POST(req: Request) {
  try {
    const session = await auth();
    if (!session) {
      return NextResponse.json({ message: 'Vui lòng đăng nhập' }, { status: 401 });
    }

    const { accountId } = await req.json();
    await connectDB();

    const account = await Account.findById(accountId).populate('category');
    if (!account || account.status !== 'available') {
      return NextResponse.json({ message: 'Tài khoản không tồn tại hoặc đã bán' }, { status: 400 });
    }

    const user = await User.findById(session.user.id);
    if (!user) {
      return NextResponse.json({ message: 'Không tìm thấy thông tin người dùng' }, { status: 400 });
    }

    // Check balance
    if (user.balance < account.price) {
      return NextResponse.json({ message: 'Số dư không đủ, vui lòng nạp thêm' }, { status: 400 });
    }

    // Deduct balance and update status
    const balanceBefore = user.balance;
    user.balance -= account.price;
    account.status = 'sold';

    await user.save();
    await account.save();

    // Create Order
    const newOrder = new Order({
      user: user._id,
      account: account._id,
      amount: account.price,
      paymentMethod: 'balance',
      status: 'completed',
      accountData: account.accountData, // Store a snapshot of the credentials
    });
    await newOrder.save();

    // Create Transaction
    const newTransaction = new Transaction({
      user: user._id,
      type: 'purchase',
      amount: -account.price,
      balanceBefore,
      balanceAfter: user.balance,
      description: `Mua acc ${account.msCode}`,
      reference: newOrder._id.toString(),
    });
    await newTransaction.save();

    return NextResponse.json({ message: 'Thanh toán thành công', order: newOrder }, { status: 201 });
  } catch (error: any) {
    return NextResponse.json({ message: error.message || 'Lỗi thanh toán' }, { status: 500 });
  }
}
