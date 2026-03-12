export const getBooks = async () => {
  const response = await fetch("https://jsonplaceholder.typicode.com/albums");
  if (!response.ok) {
    throw new Error("データの取得に失敗しました");
  }
  const data = await response.json();
  return data;
};
