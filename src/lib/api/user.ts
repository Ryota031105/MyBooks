export const getUsers = async () => {
  const response = await fetch("https://jsonplaceholder.typicode.com/users");
  if (!response.ok) {
    throw new Error("データの取得に失敗しました");
  }
  const data = await response.json();
  return data;
};

export const getUserById = async (userId: number) => {
  const response = await fetch(
    `https://jsonplaceholder.typicode.com/users/${userId}`,
  );
  if (!response.ok) {
    throw new Error("データの取得に失敗しました");
  }
  const data = await response.json();
  return data;
};
