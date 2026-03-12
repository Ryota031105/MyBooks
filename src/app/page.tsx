export default function Page() {
  return (
    <>
      {/* 外側の枠：画面全体に対して「内側の箱」を中央に配置する */}
      <div className="flex flex-col items-center justify-center p-4">
        {/* 内側の箱：この箱の中で左端を揃える。gap-8で各ブロックの間に余白を作る */}
        <div className="flex flex-col gap-8 max-w-2xl">
          {/* 氏原さんのブロック */}
          <div>
            <div className="font-bold text-lg mb-1">【氏原】（メガネ金髪）</div>
            <div>37歳の元芸人「ブチギレ氏原」、社員4人の会社の社長。</div>
            <div>神経質で、かなりの潔癖。ニオイに異常に敏感。</div>
            <div>胃が荒れるため、夜９時以降は食事できない。</div>
            <div>芸人時代の相方サカモトと１０年間一緒に住んでいる。</div>
            <div>不憫な状態になってる氏原が大好きで、やや性格悪め。</div>
          </div>

          {/* 上田さんのブロック */}
          <div>
            <div className="font-bold text-lg mb-1">【上田】（カメラマン）</div>
            <div>31歳の放送作家、企画・編集・撮影担当。</div>
            <div>不憫な状態になってる氏原が大好きで、やや性格悪め。</div>
            <div>
              放送作家業「ゴッドタン」「あちこちオードリー」「BSノブロック」など
            </div>
          </div>

          {/* サカモトさんのブロック */}
          <div>
            <div className="font-bold text-lg mb-1">
              【サカモト】（男前元気）
            </div>
            <div>37歳で氏原の高校の同級生で、芸人時代の相方。</div>
            <div>氏原の会社の副社長で、定期的に氏原にキレられる。元気。</div>
          </div>
        </div>
      </div>
    </>
  );
}
