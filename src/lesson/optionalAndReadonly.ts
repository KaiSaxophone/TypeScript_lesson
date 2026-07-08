// ここにコードを書きながら確認しましょう！

type User = {
  name: string;
  age?: number; // あってもなくても良い
};

const user1: User = { name: '太郎', age: 25 }; // OK
const user2: User = { name: '花子' };          // OK（ageがなくても問題ない）

console.log(user1.age)
console.log(user2.age)

// ageの型はnumber | undefinedなので、そのまま計算に使うとコンパイルエラーになる
const nextAge = user1.age + 1; // コンパイルエラー




// 練習問題
// 問題 1
type UserFormData = {
  name: string;
  email: string;
  age?: number;
  address?: string;
}

const form1: UserFormData = { name: '太郎', email: 'taro@example.com' };
const form2: UserFormData = { name: '花子', email: 'hanako@example.com', age: 25 };
const form3: UserFormData = { name: '次郎', email: 'jiro@example.com', age: 30, address: '東京都渋谷区' };

// 問題 2
type SystemSettings = {
  readonly appName: string;
  readonly maxRetryCount: number;
  readonly debugMode?: boolean;
}

const settings: SystemSettings = {
  appName: 'TaskManager',
  maxRetryCount: 3,
  debugMode: true,
};

// 下記がすべてコンパイルエラーになること
settings.appName = 'OtherApp';
settings.maxRetryCount = 5;
