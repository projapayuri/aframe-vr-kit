/* vr-shared 0.5.0：旧HTMLの読み込み行を残せる互換ファイル。
   共有機能はvr-kit.jsへ統合済み。新しいHTMLでこのファイルは不要。 */
if (typeof vrConnect !== 'function') {
  throw new Error('[vr-kit] vrConnectはvr-kit v0.5.0へ統合しました。先に同じ版のvr-kit.jsを読み込んでください。');
}
