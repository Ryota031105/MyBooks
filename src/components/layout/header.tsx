import { useState } from "react";
import { Link } from "react-router-dom";
import ReactIcon from "../../assets/react-icon";

// メニュー項目のデータ（リンク先と表示名）を配列にまとめることでコードをスッキリさせます
// ※パスは元のコードに合わせていますが、必要に応じて修正してください
const NAV_LINKS = [
  { path: "/books", label: "アルバム一覧" },
  { path: "/users", label: "ユーザー" },
  { path: "/users", label: "アカウント" },
  { path: "/users", label: "コンタクト" },
  { path: "/users", label: "商品" },
  { path: "/users", label: "設定" },
];

export default function Header() {
  // サイドバーの開閉状態を管理するState
  const [isSidebarOpen, setIsSidebarOpen] = useState(false);

  // メニューの開閉を切り替える関数
  const toggleSidebar = () => {
    setIsSidebarOpen(!isSidebarOpen);
  };

  return (
    <>
      <header className="sticky top-0 z-50 w-full bg-gray-800 text-white p-4">
        <div className="flex items-center justify-between">
          {/* ロゴ部分 */}
          <Link
            to="/"
            className="transition hover:brightness-95 active:brightness-90"
          >
            <ReactIcon />
          </Link>

          {/* デスクトップ用メニュー (画面幅がmd以上の時だけ表示) */}
          <ul className="hidden md:flex gap-2 p-0 m-0">
            {NAV_LINKS.map((link, index) => (
              <li key={index}>
                <Link to={link.path}>
                  <div className="text-amber-50 mx-2 hover:text-gray-300 transition-colors">
                    {link.label}
                  </div>
                </Link>
              </li>
            ))}
          </ul>

          {/* モバイル用ハンバーガーボタン (画面幅がmd未満の時だけ表示) */}
          <button
            onClick={toggleSidebar}
            className="md:hidden flex flex-col justify-center items-center w-8 h-8 space-y-1.5 focus:outline-none z-50"
            aria-label="メニューを開く"
          >
            {/* 三本線の描画（開いている時はバツ印になるアニメーション付き） */}
            <span
              className={`block w-6 h-0.5 bg-white transition-transform duration-300 ${isSidebarOpen ? "rotate-45 translate-y-2" : ""}`}
            ></span>
            <span
              className={`block w-6 h-0.5 bg-white transition-opacity duration-300 ${isSidebarOpen ? "opacity-0" : "opacity-100"}`}
            ></span>
            <span
              className={`block w-6 h-0.5 bg-white transition-transform duration-300 ${isSidebarOpen ? "-rotate-45 -translate-y-2" : ""}`}
            ></span>
          </button>
        </div>
      </header>

      {/* サイドバーの背景（オーバーレイ）
        メニューが開いている時は背景を暗くし、クリックで閉じるようにする
      */}
      {isSidebarOpen && (
        <div
          className="fixed inset-0 bg-black opacity-50 z-30 md:hidden"
          onClick={toggleSidebar}
        ></div>
      )}

      {/* サイドバー本体
        右側からスライドインするアニメーションを付与
      */}
      <div
        className={`fixed top-0 right-0 h-full w-64 bg-gray-800 z-40 transform transition-transform duration-300 ease-in-out md:hidden ${
          isSidebarOpen ? "translate-x-0" : "translate-x-full"
        }`}
      >
        <div className="p-6 mt-16">
          <ul className="flex flex-col gap-6 p-0 m-0">
            {NAV_LINKS.map((link, index) => (
              <li key={index}>
                <Link
                  to={link.path}
                  className="no-underline! block"
                  onClick={toggleSidebar} // リンクをクリックしたらサイドバーを閉じる
                >
                  <div className="text-amber-50 text-lg hover:text-gray-300 transition-colors">
                    {link.label}
                  </div>
                </Link>
              </li>
            ))}
          </ul>
        </div>
      </div>
    </>
  );
}
