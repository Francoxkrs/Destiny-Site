/**
 * Ícone de cada habilidade das árvores v2.
 * Enquanto a arte pintada não existe, cada nó mostra um kanji próprio (na ordem dos nós do JSON da classe).
 * Quando a arte de uma habilidade ficar pronta, salve em public/img/habilidades/<id do nó>.webp
 * (ex.: batalha.bastiao.provocar.webp, quadrado 256 px) e ponha o id em COM_ARTE.
 */
export const KANJI_NOS = {
  arcano: '焦流溢蓄裂印賢糸眼広錨陣図嵐読逸消黙式否鏡彗網吸',
  artifice: '匠鞴焼刻炉合銘台機盤工調板械符双響助核改偶輪紋巨',
  balistico: '狙鷲跳追盲標砲連倹雨獣雹続爆警退釘哨雷囲死導壁終',
  batalha: '挑構垣護鉄列先結守斬鑑魂返武進吼血狩勢復不盾猛城',
  caos: '火砕鎖爆遠波混騒妨解粗崩電渾償痛契賭冷際無縮喰殉',
  conjurador: '盟絆借斥庇獣化群速贄役隊潮召纏騎融突甲三鵺王巨魂',
  curandeiro: '診息癒院環再聖障繋祝浄天盾誓枯酷弱毒熱疫奪社棘衡',
  sombras: '面影通偽皮貌無隙観毒契双処隠跡耳闇録脅網諜寂的裏',
  vazio: '牙嗅付狩恐塞絶溢飢空肉石越禁重黙死響庵乾無噛肺檻',
};

/** Ids dos nós que já têm arte pintada em public/img/habilidades/. */
export const COM_ARTE = new Set([]);

export const iconeDoNo = (slug, i, id) => ({
  k: [...(KANJI_NOS[slug] ?? '')][i] ?? '道',
  img: COM_ARTE.has(id) ? `/img/habilidades/${id}.webp` : null,
});
