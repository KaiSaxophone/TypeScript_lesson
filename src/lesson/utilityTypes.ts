// ここにコードを書きながら確認しましょう！

// Pick
type User1 = {
  id: number;
  name: string;
  email: string;
  password: string;
};

type UserPreview = Pick<User1, 'id' | 'name'>;


// Omit
type User2 = {
  id: number;
  name: string;
  email: string;
  password: string;
};

type PublicUser = Omit<User2, 'password'>;


// Partial
type User3 = {
  id: number;
  name: string;
  email: string;
};

type PartialUser = Partial<User3>;

function updateUser(id: number, changes: Partial<User3>) {
  console.log(`ID: ${id} を更新`, changes);
}

updateUser(1, { name: '山田花子' });              // nameだけ更新
updateUser(2, { email: 'new@example.com' });      // emailだけ更新
updateUser(3, { name: '佐藤太郎', email: 'sato@example.com' }); // 両方更新





// 練習問題
// 問題 1
type ProductSummary = Pick<Product, 'name' | 'stock'>
type ProductWithoutStock = Omit<Product, 'stock'>

type Product = {
  id: number;
  name: string;
  price: number;
  stock: number;
  description: string;
};

const summary: ProductSummary = { name: 'TypeScript入門', stock: 10 };
const product: ProductWithoutStock = {
  id: 1,
  name: 'TypeScript入門',
  price: 2800,
  description: 'TypeScriptの基礎を学べる入門書'
};

console.log(summary.name);
console.log(product.price);

// 問題 2
type Task = {
  id: number;
  title: string;
  done: boolean;
};

type Priority = 'high' | 'medium' | 'low';

function updateTask(id: number, changes: Partial<Task>) {
  console.log(`タスク ${id} を更新`, changes);
}

const priorityLabels: Record<Priority, string> = {
  high:   '高',
  medium: '中',
  // low:    '低'
};

updateTask(1, { done: true });
updateTask(2, { title: '買い物', done: false });
console.log(priorityLabels.high);