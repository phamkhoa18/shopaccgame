import { NextResponse } from 'next/server';
import connectDB from '@/lib/db';
import { Account } from '@/models/Account';
import { auth } from '@/lib/auth';

export async function GET(req: Request) {
  try {
    await connectDB();
    const { searchParams } = new URL(req.url);
    const categoryId = searchParams.get('categoryId');
    const status = searchParams.get('status');

    let query: any = {};
    if (categoryId) query.category = categoryId;
    if (status) query.status = status;

    const accounts = await Account.find(query).populate('category').sort({ createdAt: -1 });
    
    // Hide accountData (credentials) unless it's an admin requesting or user is viewing a purchased account (handled separately)
    const session = await auth();
    const isAdmin = session && (session.user as any).role === 'admin';

    const safeAccounts = accounts.map(acc => {
      const doc = acc.toObject();
      if (!isAdmin) {
        delete doc.accountData;
      }
      return doc;
    });

    return NextResponse.json(safeAccounts);
  } catch (error) {
    return NextResponse.json({ message: 'Lỗi tải danh sách tài khoản' }, { status: 500 });
  }
}

export async function POST(req: Request) {
  try {
    const session = await auth();
    if (!session || (session.user as any).role !== 'admin') {
      return NextResponse.json({ message: 'Không có quyền truy cập' }, { status: 403 });
    }

    const body = await req.json();
    await connectDB();

    const newAccount = new Account(body);
    await newAccount.save();

    return NextResponse.json(newAccount, { status: 201 });
  } catch (error: any) {
    return NextResponse.json({ message: error.message || 'Lỗi tạo tài khoản' }, { status: 500 });
  }
}
