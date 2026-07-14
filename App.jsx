import { useState, useEffect } from "react";

const initialData = {
  structures: [
    { id:"s1", level:"B1", text:"I wish I could / I wish I had...", ja:"〜できたらいいのに／〜していたらよかった（願望・後悔）" },
    { id:"s2", level:"B1", text:"If I were you, I would...", ja:"もし私があなたなら〜するでしょう（アドバイス）" },
    { id:"s3", level:"B1", text:"I've been + V-ing", ja:"ずっと〜し続けている（現在完了進行形）" },
    { id:"s4", level:"B1", text:"It's worth + V-ing", ja:"〜する価値がある" },
    { id:"s5", level:"B1", text:"I'd rather + verb than + verb", ja:"〜するよりも〜したい（好み）" },
    { id:"s6", level:"B1", text:"Despite / In spite of + noun/V-ing", ja:"〜にもかかわらず（逆接）" },
    { id:"s7", level:"B1", text:"I've always wanted to + verb", ja:"ずっと〜したかった" },
    { id:"s8", level:"B1", text:"By the time + S + V, S + will have + p.p.", ja:"〜するころには〜し終えているだろう（未来完了）" },
    { id:"s9", level:"B1", text:"As long as + S + V, ...", ja:"〜である限り／〜さえすれば" },
    { id:"s10", level:"B1", text:"There's no point in + V-ing", ja:"〜しても意味がない" },
    { id:"s11", level:"B1", text:"I'm used to + V-ing", ja:"〜することに慣れている" },
    { id:"s12", level:"B1", text:"It takes + time + to + verb", ja:"〜するのに〜かかる" },
    { id:"s13", level:"B1", text:"S + had better + verb", ja:"〜した方がいい（強めのアドバイス）" },
    { id:"s14", level:"B1", text:"What do you think about + noun/V-ing?", ja:"〜についてどう思いますか？" },
    { id:"s15", level:"B1", text:"I can't help + V-ing", ja:"〜せずにはいられない" },
    { id:"s16", level:"B1", text:"S + used to + verb", ja:"以前は〜していた（過去の習慣）" },
    { id:"s17", level:"B1", text:"The reason why ... is that ...", ja:"〜の理由は〜だ" },
    { id:"s18", level:"B1", text:"S + would rather + S + V (past)", ja:"〜してほしい（他者への願望）" },
    { id:"s19", level:"B1", text:"It seems that / It appears that ...", ja:"〜のようだ・〜と思われる" },
    { id:"s20", level:"B1", text:"S + be supposed to + verb", ja:"〜することになっている・〜すべきだ" },
    { id:"s21", level:"B1", text:"I was wondering if ...", ja:"〜かなと思っていたんですが（丁寧な質問・依頼）" },
    { id:"s22", level:"B1", text:"Do you mind if I + verb?", ja:"〜してもいいですか？（丁寧な許可を求める）" },
    { id:"s23", level:"B1", text:"I'm looking forward to + V-ing", ja:"〜を楽しみにしている" },
    { id:"s24", level:"B1", text:"S + make + O + adj/verb", ja:"〜を〜にする（使役）" },
    { id:"s25", level:"B1", text:"How about / What about + V-ing?", ja:"〜はどうですか？（提案）" },
    { id:"s26", level:"B1", text:"I don't mind + V-ing", ja:"〜してもかまわない" },
    { id:"s27", level:"B1", text:"S + find it + adj + to + verb", ja:"〜するのが〜だと感じる" },
    { id:"s28", level:"B1", text:"Unless + S + V, ...", ja:"〜しない限り〜（条件の否定）" },
    { id:"s29", level:"B1", text:"S + keep + V-ing", ja:"〜し続ける" },
    { id:"s30", level:"B1", text:"I'd like to + verb / I'd like + O + to verb", ja:"〜したい／〜に〜してほしい（丁寧な希望）" },
    { id:"s31", level:"B1", text:"S + seem to + verb", ja:"〜のようだ（主語が人・物）" },
    { id:"s32", level:"B1", text:"S + be + adj + enough to + verb", ja:"〜するのに十分なほど〜だ" },
    { id:"s33", level:"B1", text:"too + adj/adv + to + verb", ja:"〜すぎて〜できない" },
    { id:"s34", level:"B1", text:"S + get + p.p. (get used, get tired)", ja:"〜される・〜な状態になる（get受動）" },
    { id:"s35", level:"B1", text:"S + spend + time/money + V-ing", ja:"〜するのに時間・お金を使う" },
    { id:"s36", level:"B1", text:"Whenever + S + V, ...", ja:"〜するときはいつも" },
    { id:"s37", level:"B1", text:"S + would + verb (past habit)", ja:"よく〜したものだ（過去の習慣・回想）" },
    { id:"s38", level:"B1", text:"S + be + worth + noun", ja:"〜は〜の価値がある" },
    { id:"s39", level:"B1", text:"I hope + S + V", ja:"〜だといいなと思う（希望）" },
    { id:"s40", level:"B1", text:"S + have + O + p.p.", ja:"〜を〜してもらう（使役受動）" },
    { id:"s41", level:"B1", text:"both A and B", ja:"AもBも両方" },
    { id:"s42", level:"B1", text:"either A or B / neither A nor B", ja:"AかBのどちらか／AもBもどちらも〜ない" },
    { id:"s43", level:"B1", text:"S + be + about to + verb", ja:"まさに〜しようとしている" },
    { id:"s44", level:"B1", text:"S + have difficulty / trouble + V-ing", ja:"〜するのに苦労する" },
    { id:"s45", level:"B1", text:"It's no use + V-ing", ja:"〜しても無駄だ" },
    { id:"s46", level:"B1", text:"on condition that + S + V", ja:"〜という条件で" },
    { id:"s47", level:"B1", text:"in order to + verb / so as to + verb", ja:"〜するために（目的）" },
    { id:"s48", level:"B1", text:"S + let + O + verb", ja:"〜に〜させる（許可の使役）" },
    { id:"s49", level:"B1", text:"I'd say that ...", ja:"〜だと思います（控えめな意見）" },
    { id:"s50", level:"B1", text:"so + adj/adv + that + S + V", ja:"とても〜なので〜だ（結果節）" },
    { id:"s51", level:"B2", text:"Not only ... but also ...", ja:"〜だけでなく〜も（強調）" },
    { id:"s52", level:"B2", text:"Having + past participle, ...", ja:"〜してしまった後で〜（完了分詞構文）" },
    { id:"s53", level:"B2", text:"What I find interesting is that ...", ja:"私が興味深いと思うのは〜ということ（分裂文）" },
    { id:"s54", level:"B2", text:"It is + adj + that + S + should ...", ja:"〜すべきであることは〜だ（仮定法should）" },
    { id:"s55", level:"B2", text:"The more ... the more ...", ja:"〜すればするほど〜（比例表現）" },
    { id:"s56", level:"B2", text:"Rarely / Seldom + auxiliary + S + V", ja:"めったに〜しない（否定副詞倒置）" },
    { id:"s57", level:"B2", text:"It was not until ... that ...", ja:"〜して初めて〜した（強調構文）" },
    { id:"s58", level:"B2", text:"S + V, only to find that ...", ja:"〜したところ〜だとわかった（失望・驚き）" },
    { id:"s59", level:"B2", text:"Whatever / However + adj + S + V, ...", ja:"たとえ〜でも（譲歩節）" },
    { id:"s60", level:"B2", text:"S + tend to + verb", ja:"〜する傾向がある" },
    { id:"s61", level:"B2", text:"S + be known to + verb", ja:"〜することで知られている" },
    { id:"s62", level:"B2", text:"It is widely believed that ...", ja:"〜と広く信じられている" },
    { id:"s63", level:"B2", text:"S + cannot be overemphasized", ja:"〜はいくら強調してもしすぎない" },
    { id:"s64", level:"B2", text:"Given that + S + V, ...", ja:"〜を考えると・〜という事実を踏まえると" },
    { id:"s65", level:"B2", text:"S + be attributed to + noun", ja:"〜は〜によるものだ・〜に帰因する" },
    { id:"s66", level:"B2", text:"Rather than + V-ing, S + V", ja:"〜するよりむしろ〜する" },
    { id:"s67", level:"B2", text:"S + have yet to + verb", ja:"まだ〜していない" },
    { id:"s68", level:"B2", text:"What + S + V is (that) ...", ja:"〜するのは〜だ（分裂文・強調）" },
    { id:"s69", level:"B2", text:"S + be bound to + verb", ja:"必ず〜するはずだ" },
    { id:"s70", level:"B2", text:"On the one hand ... On the other hand ...", ja:"一方では〜・もう一方では〜（対比）" },
    { id:"s71", level:"B2", text:"S + prove to be + adj/noun", ja:"〜だと証明される・〜であることがわかる" },
    { id:"s72", level:"B2", text:"S + be likely / unlikely to + verb", ja:"〜しそうだ／〜しそうもない" },
    { id:"s73", level:"B2", text:"It is essential / crucial that + S + (should) verb", ja:"〜することが不可欠だ" },
    { id:"s74", level:"B2", text:"S + would have + p.p. (if ...)", ja:"（もし〜なら）〜だっただろう（仮定法過去完了）" },
    { id:"s75", level:"B2", text:"S + might as well + verb", ja:"〜した方がましだ・〜してもいいかもしれない" },
    { id:"s76", level:"B2", text:"regardless of + noun/V-ing", ja:"〜にかかわらず" },
    { id:"s77", level:"B2", text:"S + be + adj + to the point where ...", ja:"〜のポイントまで〜だ（程度表現）" },
    { id:"s78", level:"B2", text:"S + no longer + verb", ja:"もはや〜しない" },
    { id:"s79", level:"B2", text:"should + S + verb (conditional inversion)", ja:"万が一〜なら（仮定法倒置・フォーマル）" },
    { id:"s80", level:"B2", text:"S + be + p.p. + to + verb (passive infinitive)", ja:"〜することが〜される（受動態+不定詞）" },
    { id:"s81", level:"B2", text:"It is not uncommon for + O + to + verb", ja:"〜することは珍しくない" },
    { id:"s82", level:"B2", text:"S + V, thereby + V-ing", ja:"〜し、それによって〜する（結果・手段）" },
    { id:"s83", level:"B2", text:"S + be + to blame for + noun", ja:"〜に対して責任がある" },
    { id:"s84", level:"B2", text:"Even if + S + V, ...", ja:"たとえ〜だとしても" },
    { id:"s85", level:"B2", text:"S + have + noun + V-ing (causative)", ja:"〜に〜させる（使役：進行状態）" },
    { id:"s86", level:"B2", text:"the + comparative, the + comparative", ja:"〜すればするほど〜（比較級構文）" },
    { id:"s87", level:"B2", text:"S + be + considered + to + verb / as + noun", ja:"〜と考えられている" },
    { id:"s88", level:"B2", text:"S + be + in a position to + verb", ja:"〜できる立場にある" },
    { id:"s89", level:"B2", text:"provided that / providing that + S + V", ja:"〜という条件で（フォーマルな条件節）" },
    { id:"s90", level:"B2", text:"S + cannot help but + verb", ja:"〜せずにはいられない（強調）" },
    { id:"s91", level:"B2", text:"much as + S + V, ...", ja:"〜ではあるが（逆説的譲歩）" },
    { id:"s92", level:"B2", text:"S + happen to + verb", ja:"たまたま〜する" },
    { id:"s93", level:"B2", text:"What makes X unique is ...", ja:"Xがユニークなのは〜だ" },
    { id:"s94", level:"B2", text:"S + be + more + adj + than + S + V", ja:"〜するよりも〜だ（比較）" },
    { id:"s95", level:"B2", text:"little / few + noun (+ though + S + V)", ja:"ほとんど〜ない・少ししかない（強調）" },
    { id:"s96", level:"B2", text:"S + be + credited with + V-ing", ja:"〜したことで評価・称賛される" },
    { id:"s97", level:"B2", text:"S + be + faced with + noun", ja:"〜に直面している" },
    { id:"s98", level:"B2", text:"one of the + superlative + nouns + S + have ever + p.p.", ja:"今まで〜した中で最も〜なものの一つ" },
    { id:"s99", level:"B2", text:"S + be + inclined to + verb", ja:"〜する傾向がある・〜したい気持ちがある" },
    { id:"s100", level:"B2", text:"it strikes me that ...", ja:"〜だと気づく・〜という印象を受ける" },
    { id:"s101", level:"B2", text:"I'd like to touch base on ...", ja:"〜について少し確認したい（ビジネス口語）" },
    { id:"s102", level:"B2", text:"Going forward, we should ...", ja:"今後は〜すべきだ" },
    { id:"s103", level:"B2", text:"Let's circle back to ...", ja:"〜に話を戻しましょう" },
    { id:"s104", level:"B2", text:"With that in mind, ...", ja:"それを踏まえて" },
    { id:"s105", level:"B2", text:"I'd appreciate it if you could ...", ja:"〜していただけるとありがたい（丁寧な依頼）" },
    { id:"s106", level:"B2", text:"Just to clarify, ...", ja:"念のため確認すると" },
    { id:"s107", level:"B2", text:"Correct me if I'm wrong, but ...", ja:"間違っていたら訂正してほしいが〜" },
    { id:"s108", level:"B2", text:"In a nutshell, ...", ja:"要するに・手短に言うと" },
    { id:"s109", level:"B2", text:"Let's play it by ear", ja:"その場の状況で決めましょう" },
    { id:"s110", level:"B2", text:"We need to align on ...", ja:"〜について認識を合わせる必要がある" },
    { id:"s111", level:"C1", text:"Not until ... did ... (inversion)", ja:"〜して初めて〜した（倒置強調）" },
    { id:"s112", level:"C1", text:"Were it not for ... / Had it not been for ...", ja:"〜がなければ／〜がなかったなら（仮定法倒置）" },
    { id:"s113", level:"C1", text:"What is particularly striking is ...", ja:"特に印象的なのは〜だ（強調フレーズ）" },
    { id:"s114", level:"C1", text:"The fact that ... suggests that ...", ja:"〜という事実は〜を示唆する（論理展開）" },
    { id:"s115", level:"C1", text:"So + adj + that ... / Such + noun + that ...", ja:"非常に〜なので〜だ（結果節）" },
    { id:"s116", level:"C1", text:"It goes without saying that ...", ja:"言うまでもなく〜だ" },
    { id:"s117", level:"C1", text:"S + cannot help but + verb", ja:"〜せずにはいられない" },
    { id:"s118", level:"C1", text:"Far from + V-ing, S + ...", ja:"〜どころか〜だ（強い否定）" },
    { id:"s119", level:"C1", text:"S + be + said / believed / thought to + verb", ja:"〜と言われている／考えられている（客観表現）" },
    { id:"s120", level:"C1", text:"To what extent + do/does + S + V?", ja:"どの程度〜か（議論・エッセイで使う問い）" },
    { id:"s121", level:"C1", text:"S + V, which goes to show that ...", ja:"〜だ、これは〜を示している（付加的説明）" },
    { id:"s122", level:"C1", text:"Only when + S + V + aux + S + V (inversion)", ja:"〜するときにのみ〜する（倒置）" },
    { id:"s123", level:"C1", text:"S + be + instrumental in + V-ing", ja:"〜するのに重要な役割を果たす" },
    { id:"s124", level:"C1", text:"It remains to be seen whether ...", ja:"〜かどうかはまだわからない" },
    { id:"s125", level:"C1", text:"S + be + at the forefront of + noun", ja:"〜の最前線にいる・先頭に立っている" },
    { id:"s126", level:"C1", text:"Contrary to what many believe, ...", ja:"多くの人が信じていることとは逆に" },
    { id:"s127", level:"C1", text:"S + be + under the impression that ...", ja:"〜だという印象を持っている" },
    { id:"s128", level:"C1", text:"There is every reason to + verb", ja:"〜する十分な理由がある" },
    { id:"s129", level:"C1", text:"S + stem from + noun", ja:"〜に起因する・〜から生じる" },
    { id:"s130", level:"C1", text:"S + be + prone to + V-ing/noun", ja:"〜しがちだ・〜になりやすい" },
    { id:"s131", level:"C1", text:"It is high time + S + V (past)", ja:"そろそろ〜すべき時だ（仮定法）" },
    { id:"s132", level:"C1", text:"on the grounds that + S + V", ja:"〜という理由で（フォーマル）" },
    { id:"s133", level:"C1", text:"S + have a bearing on + noun", ja:"〜に関係している・〜に影響を与える" },
    { id:"s134", level:"C1", text:"S + be + tantamount to + V-ing/noun", ja:"〜に等しい・〜と同然だ" },
    { id:"s135", level:"C1", text:"as + S + V, so + S + V", ja:"〜するように、〜もする（対比・類比）" },
    { id:"s136", level:"C1", text:"S + fall short of + noun/V-ing", ja:"〜に達しない・期待を下回る" },
    { id:"s137", level:"C1", text:"it is worth noting that ...", ja:"〜ということは注目に値する" },
    { id:"s138", level:"C1", text:"S + be + at odds with + noun", ja:"〜と相容れない・矛盾している" },
    { id:"s139", level:"C1", text:"by virtue of + noun/V-ing", ja:"〜のおかげで・〜の理由で（フォーマル）" },
    { id:"s140", level:"C1", text:"S + stand to + verb", ja:"〜する見込みがある・〜になりそうだ" },
    { id:"s141", level:"C1", text:"not to mention + noun/V-ing", ja:"〜は言うまでもなく（追加強調）" },
    { id:"s142", level:"C1", text:"lest + S + (should) verb", ja:"〜しないように（否定目的節・フォーマル）" },
    { id:"s143", level:"C1", text:"S + be + a reflection of + noun", ja:"〜の表れ・〜を反映している" },
    { id:"s144", level:"C1", text:"for all + noun/adj, ...", ja:"〜にもかかわらず（フォーマルな逆接）" },
    { id:"s145", level:"C1", text:"S + give rise to + noun", ja:"〜を引き起こす・〜をもたらす" },
    { id:"s146", level:"C1", text:"S + be + testament to + noun", ja:"〜の証だ・〜を証明している" },
    { id:"s147", level:"C1", text:"whether or not + S + V, ...", ja:"〜かどうかにかかわらず" },
    { id:"s148", level:"C1", text:"S + be + contingent on/upon + noun", ja:"〜次第だ・〜に依存している" },
    { id:"s149", level:"C1", text:"in so far as + S + V, ...", ja:"〜する限りにおいて" },
    { id:"s150", level:"C1", text:"S + be + no stranger to + noun", ja:"〜には慣れている・〜を経験してきた" },
    { id:"s151", level:"C1", text:"needless to say, ...", ja:"言うまでもなく（文頭副詞表現）" },
    { id:"s152", level:"C1", text:"S + go so far as to + verb", ja:"〜するほど（極端なことをする）" },
    { id:"s153", level:"C1", text:"S + be + central to + noun", ja:"〜にとって中心的・核心的だ" },
    { id:"s154", level:"C1", text:"what is more / moreover", ja:"さらには・それに加えて（追加強調）" },
    { id:"s155", level:"C1", text:"in the event that + S + V, ...", ja:"もし〜の場合は（フォーマルな条件節）" },
    { id:"s156", level:"C1", text:"S + lend itself to + noun/V-ing", ja:"〜に適している・〜しやすい" },
    { id:"s157", level:"C1", text:"that said / having said that, ...", ja:"そうは言っても（逆接・譲歩）" },
    { id:"s158", level:"C1", text:"S + be + poised to + verb", ja:"〜する体制が整っている・〜しそうだ" },
    { id:"s159", level:"C1", text:"S + draw on + noun", ja:"〜を活用する・〜を参考にする" },
    { id:"s160", level:"C1", text:"as it stands / as things stand", ja:"現状では・今のところ" },
    { id:"s161", level:"C1", text:"It could be argued that ...", ja:"〜と論じることもできる（控えめな主張）" },
    { id:"s162", level:"C1", text:"There is a growing consensus that ...", ja:"〜だという見解が広がりつつある" },
    { id:"s163", level:"C1", text:"Proponents argue that ..., whereas critics contend that ...", ja:"賛成派は〜と主張するが、批判派は〜と反論する" },
    { id:"s164", level:"C1", text:"A case in point is ...", ja:"その好例が〜だ" },
    { id:"s165", level:"C1", text:"This raises the question of whether ...", ja:"これは〜かどうかという問いを提起する" },
    { id:"s166", level:"C1", text:"It is by no means clear that ...", ja:"〜は決して明らかではない" },
    { id:"s167", level:"C1", text:"All things considered, ...", ja:"すべてを考慮すると" },
    { id:"s168", level:"C1", text:"There is no denying that ...", ja:"〜であることは否定できない" },
    { id:"s169", level:"C1", text:"This is not to say that ...", ja:"だからといって〜というわけではない" },
    { id:"s170", level:"C1", text:"Insofar as + S + V, ...", ja:"〜である限りにおいて（限定）" },
    { id:"s171", level:"C1", text:"To put it bluntly, ...", ja:"率直に言えば" },
    { id:"s172", level:"C1", text:"On closer inspection, ...", ja:"よく調べてみると" },
    { id:"s173", level:"C1", text:"It would be naive to assume that ...", ja:"〜と思い込むのは甘い" },
    { id:"s174", level:"C1", text:"By the same token, ...", ja:"同様に・同じ理由で" },
    { id:"s175", level:"C1", text:"This begs the question: ...", ja:"これは当然〜という疑問を生む" },
    { id:"s176", level:"C1", text:"There is a fine line between A and B", ja:"AとBの間には微妙な境界線がある" },
    { id:"s177", level:"C1", text:"S + be + open to interpretation", ja:"〜は解釈の余地がある" },
    { id:"s178", level:"C1", text:"It is tempting to + verb, but ...", ja:"〜したくなるが、しかし〜" },
    { id:"s179", level:"C1", text:"More often than not, ...", ja:"たいていの場合" },
    { id:"s180", level:"C1", text:"S + hinge on + noun", ja:"〜は〜にかかっている・〜次第だ" },
    { id:"s181", level:"C1", text:"In essence, ...", ja:"本質的には・要するに" },
    { id:"s182", level:"C1", text:"S + be + a matter of + noun", ja:"〜は〜の問題だ" },
    { id:"s183", level:"C1", text:"It is no coincidence that ...", ja:"〜は偶然ではない" },
    { id:"s184", level:"C1", text:"S + bear out + noun", ja:"〜が〜を裏付ける・証明する" },
    { id:"s185", level:"C1", text:"S + be + a stark reminder of + noun", ja:"〜を否応なく思い起こさせるものだ" },
    { id:"s186", level:"C1", text:"For the sake of argument, let us assume ...", ja:"議論のために〜と仮定してみよう" },
    { id:"s187", level:"C1", text:"To my mind, ...", ja:"私の考えでは" },
    { id:"s188", level:"C1", text:"S + be + a question of degree", ja:"〜は程度の問題だ" },
    { id:"s189", level:"C1", text:"I'd be inclined to + verb", ja:"どちらかというと〜したい" },
    { id:"s190", level:"C1", text:"That's a fair point, but ...", ja:"それはもっともだが〜（丁寧な反論）" },
    { id:"s191", level:"C1", text:"With all due respect, ...", ja:"お言葉を返すようですが（丁寧な反対）" },
    { id:"s192", level:"C1", text:"Let me play devil's advocate", ja:"あえて反対の立場を取ると" },
    { id:"s193", level:"C1", text:"That said, I do see merit in ...", ja:"そうは言っても〜には価値がある" },
    { id:"s194", level:"C1", text:"I'm not entirely convinced that ...", ja:"〜には完全には納得していない" },
    { id:"s195", level:"C1", text:"We should err on the side of caution", ja:"慎重を期すべきだ" },
    { id:"s196", level:"C1", text:"This boils down to ...", ja:"つまるところ〜だ" },
    { id:"s197", level:"C1", text:"On balance, I would say ...", ja:"総合的に見て〜だと思う" },
    { id:"s198", level:"C1", text:"It's worth bearing in mind that ...", ja:"〜を覚えておく価値がある" },
    { id:"s199", level:"C1", text:"Let me reiterate that ...", ja:"改めて強調すると〜" },
    { id:"s200", level:"C1", text:"I want to manage expectations here", ja:"期待値を調整しておきたい" },
    { id:"s201", level:"C2", text:"Little did I know that ...", ja:"〜とは少しも知らなかった（倒置・文学的）" },
    { id:"s202", level:"C2", text:"Be that as it may, ...", ja:"それはそうかもしれないが〜（逆接・フォーマル）" },
    { id:"s203", level:"C2", text:"No sooner had ... than ... (inversion)", ja:"〜するやいなや〜した（倒置）" },
    { id:"s204", level:"C2", text:"Suffice it to say that ...", ja:"〜とだけ言っておけば十分だ" },
    { id:"s205", level:"C2", text:"Such is the + noun + that ...", ja:"〜がそれほどのものであるため〜だ（文語的強調）" },
    { id:"s206", level:"C2", text:"S + would have it that ...", ja:"〜によれば〜ということだ（引用・皮肉）" },
    { id:"s207", level:"C2", text:"Not for a moment did S + verb", ja:"一瞬も〜しなかった（否定倒置・強調）" },
    { id:"s208", level:"C2", text:"S + be + nothing short of + noun/adj", ja:"まさに〜だ・〜以外の何物でもない" },
    { id:"s209", level:"C2", text:"S + defy + noun (defy description/logic)", ja:"〜を超えている・〜では言い表せない" },
    { id:"s210", level:"C2", text:"to all intents and purposes", ja:"あらゆる点において・事実上" },
    { id:"s211", level:"C2", text:"S + be + predicated on + noun", ja:"〜を前提としている・〜に基づいている（学術）" },
    { id:"s212", level:"C2", text:"Never before has/have + S + p.p.", ja:"かつてないほど〜した（否定倒置）" },
    { id:"s213", level:"C2", text:"S + belie + noun", ja:"〜と矛盾する・〜を偽る（外見と実態の乖離）" },
    { id:"s214", level:"C2", text:"It is incumbent upon + O + to + verb", ja:"〜することは〜の義務・責任だ（フォーマル）" },
    { id:"s215", level:"C2", text:"S + be + emblematic of + noun", ja:"〜の象徴だ・〜を体現している" },
    { id:"s216", level:"C2", text:"Absent + noun, S + V", ja:"〜がなければ〜（フォーマル・法律的表現）" },
    { id:"s217", level:"C2", text:"S + run counter to + noun", ja:"〜に反している・〜と逆行している" },
    { id:"s218", level:"C2", text:"S + brook no + noun", ja:"〜を一切許さない・〜に容赦しない（文語）" },
    { id:"s219", level:"C2", text:"S + be + the embodiment of + noun", ja:"〜の権化・〜そのものだ" },
    { id:"s220", level:"C2", text:"in light of / in view of + noun, ...", ja:"〜を考慮すると・〜に照らして" },
    { id:"s221", level:"C2", text:"S + V, as evidenced by + noun", ja:"〜が示すように〜だ（証拠を示す）" },
    { id:"s222", level:"C2", text:"it stands to reason that ...", ja:"〜なのは道理にかなっている" },
    { id:"s223", level:"C2", text:"S + be + at the mercy of + noun", ja:"〜の言いなりだ・〜に翻弄される" },
    { id:"s224", level:"C2", text:"S + transcend + noun", ja:"〜を超越する・〜の枠を超える" },
    { id:"s225", level:"C2", text:"Only by + V-ing + can + S + verb (inversion)", ja:"〜することによってのみ〜できる（倒置）" },
    { id:"s226", level:"C2", text:"S + be + inextricably linked to + noun", ja:"〜と切り離せないほど密接に結びついている" },
    { id:"s227", level:"C2", text:"S + give credence to + noun", ja:"〜に信頼性・信憑性を与える" },
    { id:"s228", level:"C2", text:"S + be + diametrically opposed to + noun", ja:"〜と正反対だ・全く相容れない" },
    { id:"s229", level:"C2", text:"to put it in perspective, ...", ja:"バランスよく言えば・大局的に見ると" },
    { id:"s230", level:"C2", text:"S + be + a far cry from + noun", ja:"〜とはほど遠い・〜に全然及ばない" },
    { id:"s231", level:"C2", text:"S + cannot be divorced from + noun", ja:"〜と切り離して考えられない" },
    { id:"s232", level:"C2", text:"it is axiomatic that ...", ja:"〜は自明の理だ（学術的断言）" },
    { id:"s233", level:"C2", text:"S + be + at a crossroads", ja:"〜は岐路に立っている・転換点にある" },
    { id:"s234", level:"C2", text:"S + have far-reaching implications for + noun", ja:"〜に対して広範な影響を持つ" },
    { id:"s235", level:"C2", text:"S + be + a double-edged sword", ja:"〜は諸刃の剣だ（利点と欠点がある）" },
    { id:"s236", level:"C2", text:"S + cut to the heart of + noun", ja:"〜の核心をつく・本質に迫る" },
    { id:"s237", level:"C2", text:"no matter how + adj/adv + S + V, ...", ja:"どれほど〜でも〜（強い譲歩）" },
    { id:"s238", level:"C2", text:"S + be + fraught with + noun", ja:"〜でいっぱいだ・〜だらけだ（特に困難・危険）" },
    { id:"s239", level:"C2", text:"S + lie at the heart of + noun", ja:"〜の核心にある・〜の中心にある" },
    { id:"s240", level:"C2", text:"S + be + symptomatic of + noun", ja:"〜の症状だ・〜の表れだ" },
    { id:"s241", level:"C2", text:"Therein lies the problem", ja:"そこに問題があるのだ（強調的指摘）" },
    { id:"s242", level:"C2", text:"Herein lies the paradox: ...", ja:"ここに逆説がある：〜（学術的）" },
    { id:"s243", level:"C2", text:"S + be + a microcosm of + noun", ja:"〜は〜の縮図だ" },
    { id:"s244", level:"C2", text:"By extension, ...", ja:"そこから派生して・ひいては" },
    { id:"s245", level:"C2", text:"Conversely, ...", ja:"逆に・反対に（フォーマル）" },
    { id:"s246", level:"C2", text:"It bears repeating that ...", ja:"〜は繰り返し述べる価値がある" },
    { id:"s247", level:"C2", text:"Notwithstanding + noun, ...", ja:"〜にもかかわらず（極めてフォーマル）" },
    { id:"s248", level:"C2", text:"S + be + a corollary of + noun", ja:"〜は〜の必然的な結果だ" },
    { id:"s249", level:"C2", text:"S + be + at variance with + noun", ja:"〜と食い違っている・一致しない" },
    { id:"s250", level:"C2", text:"In the final analysis, ...", ja:"結局のところ・最終的には" },
    { id:"s251", level:"C2", text:"S + run the gamut from A to B", ja:"〜はAからBまで多岐にわたる" },
    { id:"s252", level:"C2", text:"S + be + a manifestation of + noun", ja:"〜は〜の現れだ" },
    { id:"s253", level:"C2", text:"Granted, ..., but ...", ja:"確かに〜だが、しかし〜（譲歩）" },
    { id:"s254", level:"C2", text:"S + presuppose + noun", ja:"〜を前提とする（学術）" },
    { id:"s255", level:"C2", text:"Paradoxically, ...", ja:"逆説的だが・皮肉なことに" },
    { id:"s256", level:"C2", text:"S + dovetail with + noun", ja:"〜とぴったり噛み合う・整合する" },
    { id:"s257", level:"C2", text:"It is a moot point whether ...", ja:"〜かどうかは議論の余地がある・今や無意味だ" },
    { id:"s258", level:"C2", text:"S + be + a byproduct of + noun", ja:"〜は〜の副産物だ" },
    { id:"s259", level:"C2", text:"In hindsight, ...", ja:"後から振り返れば" },
    { id:"s260", level:"C2", text:"S + lay bare + noun", ja:"〜を露わにする・暴く" },
    { id:"s261", level:"C2", text:"S + be + the antithesis of + noun", ja:"〜は〜の正反対・対極だ" },
    { id:"s262", level:"C2", text:"Ironically enough, ...", ja:"皮肉なことに" },
    { id:"s263", level:"C2", text:"S + cast doubt on + noun", ja:"〜に疑問を投げかける" },
    { id:"s264", level:"C2", text:"S + be + predicated upon the assumption that ...", ja:"〜という仮定に基づいている" },
    { id:"s265", level:"C2", text:"On the face of it, ...", ja:"一見すると・表面上は" },
    { id:"s266", level:"C2", text:"S + give the lie to + noun", ja:"〜が嘘・誤りであることを示す" },
    { id:"s267", level:"C2", text:"All else being equal, ...", ja:"他の条件が同じなら" },
    { id:"s268", level:"C2", text:"S + be + a vexed question", ja:"〜は厄介で議論の絶えない問題だ" },
    { id:"s269", level:"C2", text:"S + hold true (for) ...", ja:"〜について当てはまる・有効だ" },
    { id:"s270", level:"C2", text:"It would be disingenuous to + verb", ja:"〜するのは不誠実だろう" },
    { id:"s271", level:"C2", text:"S + underpin + noun", ja:"〜を支える・〜の基盤となる（学術）" },
    { id:"s272", level:"C2", text:"In stark contrast to + noun, ...", ja:"〜とは対照的に" },
    { id:"s273", level:"C2", text:"S + be + a slippery slope", ja:"〜は滑りやすい坂道だ（次第に悪化する論理）" },
    { id:"s274", level:"C2", text:"S + take precedence over + noun", ja:"〜より優先される" },
    { id:"s275", level:"C2", text:"This speaks volumes about ...", ja:"これは〜について多くを物語っている" },
    { id:"s276", level:"C2", text:"When all is said and done, ...", ja:"結局のところ・なんだかんだ言っても" },
    { id:"s277", level:"C2", text:"S + be + nothing short of remarkable", ja:"〜はまさに驚くべきことだ" },
    { id:"s278", level:"C2", text:"S + constitute a watershed moment", ja:"〜にとって歴史的な転換点となる" },
    { id:"s279", level:"C2", text:"S + be + inextricably bound up with + noun", ja:"〜と切っても切れない関係にある" },
    { id:"s280", level:"C2", text:"it would be remiss not to + verb", ja:"〜しないのは怠慢だ（婉曲な義務）" },
    { id:"s281", level:"C2", text:"S + defy easy categorization", ja:"簡単に分類できない・一言では言い表せない" },
    { id:"s282", level:"C2", text:"S + be + a testament to human ingenuity", ja:"〜は人間の創意工夫の証だ" },
    { id:"s283", level:"C2", text:"This is borne out by the evidence", ja:"これは証拠によって裏付けられる" },
    { id:"s284", level:"C2", text:"S + hold + noun + in high regard", ja:"〜を高く評価する・〜を尊重する" },
    { id:"s285", level:"C2", text:"S + be + at the mercy of + noun", ja:"〜の言いなりだ・〜に翻弄される" },
    { id:"s286", level:"C2", text:"to coin a phrase, ...", ja:"あえて言葉を作るとすれば〜（独自表現を導く）" },
    { id:"s287", level:"C2", text:"the extent to which + S + V + is + adj", ja:"どの程度〜するかは〜だ（学術的評価）" },
    { id:"s288", level:"C2", text:"S + be + emblematic of a broader trend", ja:"〜はより広いトレンドを象徴している" },
    { id:"s289", level:"C2", text:"S + run counter to received wisdom", ja:"〜は通説に反している" },
    { id:"s290", level:"C2", text:"as the saying goes, ...", ja:"ことわざにあるように〜" },
    { id:"s291", level:"C2", text:"S + be + a microcosm of society", ja:"〜は社会の縮図だ" },
    { id:"s292", level:"C2", text:"Suffice to say, ...", ja:"〜とだけ言っておこう" },
    { id:"s293", level:"C2", text:"S + belie its apparent simplicity", ja:"〜は見た目の単純さとは裏腹だ" },
    { id:"s294", level:"C2", text:"It bears repeating that this is significant", ja:"これが重要であることは繰り返す価値がある" },
    { id:"s295", level:"C2", text:"Paradoxically, the opposite holds true", ja:"逆説的だが、逆の方が当てはまる" },
    { id:"s296", level:"C2", text:"S + give rise to unintended consequences", ja:"〜が意図しない結果を引き起こす" },
    { id:"s297", level:"C2", text:"In the final analysis, it comes down to ...", ja:"最終的には〜に行き着く" },
    { id:"s298", level:"C2", text:"S + be + predicated on a false assumption", ja:"〜は誤った前提に基づいている" },
    { id:"s299", level:"C2", text:"This dovetails neatly with existing research", ja:"これは既存の研究とうまく合致する" },
    { id:"s300", level:"C2", text:"S + lay bare the fundamental contradictions of ...", ja:"〜の根本的な矛盾を明らかにする" },
  ],
  vocab: [
    { id:"v1",   category:"travel",   word:"fascinating",      note:"とても興味深い・魅力的な" },
    { id:"v2",   category:"travel",   word:"scenery",          note:"景色・風景" },
    { id:"v3",   category:"travel",   word:"historical",       note:"歴史的な" },
    { id:"v4",   category:"travel",   word:"unforgettable",    note:"忘れられない" },
    { id:"v5",   category:"travel",   word:"breathtaking",     note:"息をのむような" },
    { id:"v6",   category:"travel",   word:"immerse (in)",     note:"〜に没頭する・浸る" },
    { id:"v7",   category:"travel",   word:"vibrant",          note:"活気あふれる" },
    { id:"v8",   category:"travel",   word:"wander",           note:"ぶらぶら歩く・さまよう" },
    { id:"v9",   category:"travel",   word:"serene",           note:"穏やかな・静かな" },
    { id:"v10",  category:"travel",   word:"heritage",         note:"文化遺産" },
    { id:"v11",  category:"travel",   word:"picturesque",      note:"絵のように美しい" },
    { id:"v12",  category:"travel",   word:"bustling",         note:"にぎやかな・活気ある" },
    { id:"v13",  category:"travel",   word:"itinerary",        note:"旅程・スケジュール" },
    { id:"v14",  category:"travel",   word:"off the beaten path", note:"人があまり行かない場所" },
    { id:"v15",  category:"travel",   word:"authentic",        note:"本物の・正真正銘の" },
    { id:"v16",  category:"travel",   word:"landmark",         note:"名所・目印になる建物" },
    { id:"v17",  category:"travel",   word:"expedition",       note:"探検・遠征" },
    { id:"v18",  category:"travel",   word:"rustic",           note:"田舎風の・素朴な" },
    { id:"v19",  category:"travel",   word:"tranquil",         note:"静寂な・平和な" },
    { id:"v20",  category:"travel",   word:"vibrant culture",  note:"活気ある文化" },
    { id:"v21",  category:"daily",    word:"meaningful",       note:"意義深い" },
    { id:"v22",  category:"daily",    word:"relief",           note:"安堵・ほっとすること" },
    { id:"v23",  category:"daily",    word:"grateful",         note:"感謝している" },
    { id:"v24",  category:"daily",    word:"overwhelming",     note:"圧倒的な・手に負えない" },
    { id:"v25",  category:"daily",    word:"refreshing",       note:"気分爽快な・新鮮な" },
    { id:"v26",  category:"daily",    word:"fulfilling",       note:"充実感を与える" },
    { id:"v27",  category:"daily",    word:"routine",          note:"日課・ルーティン" },
    { id:"v28",  category:"daily",    word:"spontaneous",      note:"自発的な・思いつきの" },
    { id:"v29",  category:"daily",    word:"anxious",          note:"不安な・心配している" },
    { id:"v30",  category:"daily",    word:"content (adj)",    note:"満足している" },
    { id:"v31",  category:"daily",    word:"irritated",        note:"イライラした" },
    { id:"v32",  category:"daily",    word:"drained",          note:"エネルギーを使い果たした" },
    { id:"v33",  category:"daily",    word:"motivated",        note:"やる気がある" },
    { id:"v34",  category:"daily",    word:"resilient",        note:"回復力のある・しなやかな" },
    { id:"v35",  category:"daily",    word:"hectic",           note:"とても忙しい・慌ただしい" },
    { id:"v36",  category:"daily",    word:"mundane",          note:"ありふれた・日常的な" },
    { id:"v37",  category:"daily",    word:"cherish",          note:"大切にする・心に秘める" },
    { id:"v38",  category:"daily",    word:"cope with",        note:"〜に対処する" },
    { id:"v39",  category:"daily",    word:"take for granted", note:"当たり前だと思う" },
    { id:"v40",  category:"daily",    word:"reminisce",        note:"懐かしむ・回想する" },
    { id:"v41",  category:"work",     word:"rewarding",        note:"やりがいのある" },
    { id:"v42",  category:"work",     word:"demanding",        note:"要求が高い・きつい" },
    { id:"v43",  category:"work",     word:"collaborate",      note:"協力する・共同作業する" },
    { id:"v44",  category:"work",     word:"initiative",       note:"主体的に動くこと" },
    { id:"v45",  category:"work",     word:"streamline",       note:"効率化する" },
    { id:"v46",  category:"work",     word:"pivotal",          note:"非常に重要な" },
    { id:"v47",  category:"work",     word:"delegate",         note:"仕事を任せる・委任する" },
    { id:"v48",  category:"work",     word:"burnout",          note:"燃え尽き症候群" },
    { id:"v49",  category:"work",     word:"proactive",        note:"積極的な・先を見越した" },
    { id:"v50",  category:"work",     word:"deadline",         note:"締め切り" },
    { id:"v51",  category:"work",     word:"constructive",     note:"建設的な" },
    { id:"v52",  category:"work",     word:"leverage",         note:"〜をうまく活用する" },
    { id:"v53",  category:"work",     word:"accountable",      note:"責任を持つ・説明責任がある" },
    { id:"v54",  category:"work",     word:"benchmark",        note:"基準・目標値" },
    { id:"v55",  category:"work",     word:"adaptable",        note:"適応力のある" },
    { id:"v56",  category:"work",     word:"pitch (v)",        note:"提案する・売り込む" },
    { id:"v57",  category:"work",     word:"transparent",      note:"透明性のある・オープンな" },
    { id:"v58",  category:"work",     word:"momentum",         note:"勢い・モメンタム" },
    { id:"v59",  category:"work",     word:"feasible",         note:"実現可能な" },
    { id:"v60",  category:"work",     word:"hands-on",         note:"実践的な・直接関与する" },
    { id:"v61",  category:"opinion",  word:"perspective",      note:"視点・観点" },
    { id:"v62",  category:"opinion",  word:"compelling",       note:"説得力のある・興味をひく" },
    { id:"v63",  category:"opinion",  word:"contradict",       note:"矛盾する・反論する" },
    { id:"v64",  category:"opinion",  word:"acknowledge",      note:"認める・認識する" },
    { id:"v65",  category:"opinion",  word:"elaborate (on)",   note:"詳しく説明する" },
    { id:"v66",  category:"opinion",  word:"arguably",         note:"おそらく・ある意味では" },
    { id:"v67",  category:"opinion",  word:"controversial",    note:"議論を呼ぶ・論争的な" },
    { id:"v68",  category:"opinion",  word:"bias",             note:"偏見・先入観" },
    { id:"v69",  category:"opinion",  word:"nuance",           note:"ニュアンス・微妙な差異" },
    { id:"v70",  category:"opinion",  word:"objective (adj)",  note:"客観的な" },
    { id:"v71",  category:"opinion",  word:"subjective",       note:"主観的な" },
    { id:"v72",  category:"opinion",  word:"take into account",note:"〜を考慮に入れる" },
    { id:"v73",  category:"opinion",  word:"in retrospect",    note:"振り返ってみると" },
    { id:"v74",  category:"opinion",  word:"to a certain extent", note:"ある程度は" },
    { id:"v75",  category:"opinion",  word:"hypothetically",   note:"仮定の話として" },
    { id:"v76",  category:"opinion",  word:"advocate (for)",   note:"〜を支持する・擁護する" },
    { id:"v77",  category:"opinion",  word:"refute",           note:"反論する・否定する" },
    { id:"v78",  category:"opinion",  word:"imply",            note:"暗示する・ほのめかす" },
    { id:"v79",  category:"opinion",  word:"generalize",       note:"一般化する" },
    { id:"v80",  category:"opinion",  word:"draw a conclusion",note:"結論を出す" },
    { id:"v81",  category:"social",   word:"empathy",          note:"共感・感情移入" },
    { id:"v82",  category:"social",   word:"supportive",       note:"支えになる・協力的な" },
    { id:"v83",  category:"social",   word:"bond (n/v)",       note:"絆・つながる" },
    { id:"v84",  category:"social",   word:"trust",            note:"信頼・信頼する" },
    { id:"v85",  category:"social",   word:"compromise",       note:"妥協・折り合い" },
    { id:"v86",  category:"social",   word:"miscommunication", note:"意思疎通のミス" },
    { id:"v87",  category:"social",   word:"reliable",         note:"信頼できる" },
    { id:"v88",  category:"social",   word:"conflict",         note:"対立・衝突" },
    { id:"v89",  category:"social",   word:"get along with",   note:"〜と仲良くやる" },
    { id:"v90",  category:"social",   word:"considerate",      note:"思いやりのある" },
    { id:"v91",  category:"social",   word:"gossip",           note:"うわさ話・噂をする" },
    { id:"v92",  category:"social",   word:"peer pressure",    note:"同調圧力" },
    { id:"v93",  category:"social",   word:"awkward",          note:"気まずい・ぎこちない" },
    { id:"v94",  category:"social",   word:"genuine",          note:"本物の・心からの" },
    { id:"v95",  category:"social",   word:"networking",       note:"人脈作り" },
    { id:"v96",  category:"social",   word:"inclusive",        note:"包括的な・排他的でない" },
    { id:"v97",  category:"social",   word:"outgoing",         note:"社交的な・外向きの" },
    { id:"v98",  category:"social",   word:"introvert",        note:"内向的な人" },
    { id:"v99",  category:"social",   word:"reconcile",        note:"和解する・仲直りする" },
    { id:"v100", category:"social",   word:"mutual",           note:"お互いの・相互の" },
    { id:"v101", category:"society",  word:"inequality",       note:"不平等" },
    { id:"v102", category:"society",  word:"sustainable",      note:"持続可能な" },
    { id:"v103", category:"society",  word:"globalization",    note:"グローバル化" },
    { id:"v104", category:"society",  word:"diversity",        note:"多様性" },
    { id:"v105", category:"society",  word:"discrimination",   note:"差別" },
    { id:"v106", category:"society",  word:"stereotype",       note:"ステレオタイプ・固定観念" },
    { id:"v107", category:"society",  word:"awareness",        note:"意識・認識" },
    { id:"v108", category:"society",  word:"welfare",          note:"福祉・幸福" },
    { id:"v109", category:"society",  word:"legislation",      note:"法律・立法" },
    { id:"v110", category:"society",  word:"tackle (an issue)",note:"問題に取り組む" },
    { id:"v111", category:"society",  word:"marginalized",     note:"社会的に疎外された" },
    { id:"v112", category:"society",  word:"empower",          note:"力を与える・エンパワーする" },
    { id:"v113", category:"society",  word:"ethical",          note:"倫理的な" },
    { id:"v114", category:"society",  word:"reform",           note:"改革・改革する" },
    { id:"v115", category:"society",  word:"privilege",        note:"特権" },
    { id:"v116", category:"society",  word:"carbon footprint", note:"炭素排出量" },
    { id:"v117", category:"society",  word:"misinformation",   note:"誤った情報" },
    { id:"v118", category:"society",  word:"humanitarian",     note:"人道主義の・人道的な" },
    { id:"v119", category:"society",  word:"infrastructure",   note:"インフラ" },
    { id:"v120", category:"society",  word:"accountability",   note:"説明責任" },
    { id:"v121", category:"education",word:"curriculum",       note:"カリキュラム・教育課程" },
    { id:"v122", category:"education",word:"critical thinking",note:"批判的思考" },
    { id:"v123", category:"education",word:"acquire",          note:"習得する・身につける" },
    { id:"v124", category:"education",word:"grasp",            note:"理解する・把握する" },
    { id:"v125", category:"education",word:"absorb",           note:"吸収する・理解する" },
    { id:"v126", category:"education",word:"retain",           note:"記憶に保持する" },
    { id:"v127", category:"education",word:"stimulating",      note:"刺激的な・興味をかき立てる" },
    { id:"v128", category:"education",word:"hands-on learning",note:"実践的な学習" },
    { id:"v129", category:"education",word:"self-discipline",  note:"自己規律・自制心" },
    { id:"v130", category:"education",word:"profound",         note:"深い・重大な" },
    { id:"v131", category:"education",word:"articulate (v)",   note:"明確に表現する" },
    { id:"v132", category:"education",word:"internalize",      note:"内面化する・自分のものにする" },
    { id:"v133", category:"education",word:"inquiry",          note:"探求・問い合わせ" },
    { id:"v134", category:"education",word:"facilitate",       note:"促進する・円滑にする" },
    { id:"v135", category:"education",word:"literacy",         note:"読み書き能力・リテラシー" },
    { id:"v136", category:"education",word:"evaluate",         note:"評価する" },
    { id:"v137", category:"education",word:"self-motivated",   note:"自発的にやる気がある" },
    { id:"v138", category:"education",word:"conceptual",       note:"概念的な" },
    { id:"v139", category:"education",word:"breakthrough",     note:"突破口・大きな進歩" },
    { id:"v140", category:"education",word:"foster",           note:"育てる・促進する" },
    { id:"v141", category:"emotion",  word:"devastated",       note:"打ちのめされた・ひどく悲しい" },
    { id:"v142", category:"emotion",  word:"elated",           note:"非常に喜んでいる・有頂天" },
    { id:"v143", category:"emotion",  word:"nostalgic",        note:"懐かしい気持ちの" },
    { id:"v144", category:"emotion",  word:"melancholy",       note:"もの悲しさ・憂鬱" },
    { id:"v145", category:"emotion",  word:"apprehensive",     note:"不安な・心配な" },
    { id:"v146", category:"emotion",  word:"indifferent",      note:"無関心な" },
    { id:"v147", category:"emotion",  word:"conflicted",       note:"葛藤している" },
    { id:"v148", category:"emotion",  word:"at ease",          note:"くつろいでいる・安心している" },
    { id:"v149", category:"emotion",  word:"bewildered",       note:"当惑した・途方に暮れた" },
    { id:"v150", category:"emotion",  word:"enthusiasm",       note:"熱意・情熱" },
    { id:"v151", category:"emotion",  word:"frustration",      note:"フラストレーション・欲求不満" },
    { id:"v152", category:"emotion",  word:"longing",          note:"憧れ・切望" },
    { id:"v153", category:"emotion",  word:"reassured",        note:"安心させられた" },
    { id:"v154", category:"emotion",  word:"vulnerable",       note:"傷つきやすい・無防備な" },
    { id:"v155", category:"emotion",  word:"envious",          note:"うらやましい・嫉妬している" },
    { id:"v156", category:"emotion",  word:"remorse",          note:"後悔・良心の呵責" },
    { id:"v157", category:"emotion",  word:"compassion",       note:"思いやり・共感" },
    { id:"v158", category:"emotion",  word:"dread",            note:"ひどく恐れる・恐怖" },
    { id:"v159", category:"emotion",  word:"exhilarated",      note:"とても興奮した・爽快な" },
    { id:"v160", category:"emotion",  word:"content (adj)",    note:"満足している・穏やかな" },
    { id:"v161", category:"food",     word:"savor",            note:"味わう・じっくり楽しむ" },
    { id:"v162", category:"food",     word:"cuisine",          note:"料理・食文化" },
    { id:"v163", category:"food",     word:"indulge (in)",     note:"〜を思う存分楽しむ" },
    { id:"v164", category:"food",     word:"appetizing",       note:"食欲をそそる" },
    { id:"v165", category:"food",     word:"delicacy",         note:"珍味・特産品" },
    { id:"v166", category:"food",     word:"bland",            note:"味が薄い・おもしろみのない" },
    { id:"v167", category:"food",     word:"wholesome",        note:"体に良い・健全な" },
    { id:"v168", category:"food",     word:"aromatic",         note:"香りのよい" },
    { id:"v169", category:"food",     word:"texture",          note:"食感・質感" },
    { id:"v170", category:"food",     word:"comfort food",     note:"ほっとする食べ物" },
    { id:"v171", category:"food",     word:"fermented",        note:"発酵した" },
    { id:"v172", category:"food",     word:"staple",           note:"主食・定番のもの" },
    { id:"v173", category:"food",     word:"fusion",           note:"融合・フュージョン料理" },
    { id:"v174", category:"food",     word:"portion",          note:"一人前・量" },
    { id:"v175", category:"food",     word:"sustainable eating",note:"環境に配慮した食べ方" },
    { id:"v176", category:"health",   word:"sedentary",        note:"座りっぱなしの・運動不足の" },
    { id:"v177", category:"health",   word:"vigorous",         note:"活発な・力強い" },
    { id:"v178", category:"health",   word:"moderate",         note:"適度な・穏やかな" },
    { id:"v179", category:"health",   word:"chronic",          note:"慢性的な" },
    { id:"v180", category:"health",   word:"immunity",         note:"免疫（力）" },
    { id:"v181", category:"health",   word:"well-being",       note:"幸福・健康的な状態" },
    { id:"v182", category:"health",   word:"mindfulness",      note:"マインドフルネス" },
    { id:"v183", category:"health",   word:"metabolism",       note:"代謝" },
    { id:"v184", category:"health",   word:"fatigue",          note:"疲労・疲れ" },
    { id:"v185", category:"health",   word:"nourishing",       note:"栄養になる・養う" },
    { id:"v186", category:"health",   word:"posture",          note:"姿勢" },
    { id:"v187", category:"health",   word:"hydrated",         note:"水分補給できている" },
    { id:"v188", category:"health",   word:"mental health",    note:"メンタルヘルス" },
    { id:"v189", category:"health",   word:"threshold",        note:"限界・閾値" },
    { id:"v190", category:"health",   word:"recuperate",       note:"回復する" },
    { id:"v191", category:"tech",     word:"innovative",       note:"革新的な" },
    { id:"v192", category:"tech",     word:"artificial intelligence", note:"人工知能（AI）" },
    { id:"v193", category:"tech",     word:"automation",       note:"自動化" },
    { id:"v194", category:"tech",     word:"algorithm",        note:"アルゴリズム" },
    { id:"v195", category:"tech",     word:"disruption",       note:"破壊的変革・混乱" },
    { id:"v196", category:"tech",     word:"digital literacy", note:"デジタルリテラシー" },
    { id:"v197", category:"tech",     word:"cybersecurity",    note:"サイバーセキュリティ" },
    { id:"v198", category:"tech",     word:"data-driven",      note:"データに基づいた" },
    { id:"v199", category:"tech",     word:"scalable",         note:"拡張可能な" },
    { id:"v200", category:"tech",     word:"obsolete",         note:"時代遅れの・廃れた" },
    { id:"v201", category:"tech",     word:"interface",        note:"インターフェース・接点" },
    { id:"v202", category:"tech",     word:"seamless",         note:"シームレスな・継ぎ目のない" },
    { id:"v203", category:"tech",     word:"optimize",         note:"最適化する" },
    { id:"v204", category:"tech",     word:"virtual",          note:"仮想の・バーチャルの" },
    { id:"v205", category:"tech",     word:"connectivity",     note:"接続性・つながり" },
    { id:"v206", category:"arts",     word:"evocative",        note:"感情・記憶を呼び起こす" },
    { id:"v207", category:"arts",     word:"aesthetic",        note:"美的な・審美的な" },
    { id:"v208", category:"arts",     word:"interpret",        note:"解釈する" },
    { id:"v209", category:"arts",     word:"expressive",       note:"表現力豊かな" },
    { id:"v210", category:"arts",     word:"abstract",         note:"抽象的な" },
    { id:"v211", category:"arts",     word:"convey",           note:"伝える・表現する" },
    { id:"v212", category:"arts",     word:"critique",         note:"批評・批判的評価" },
    { id:"v213", category:"arts",     word:"inspire",          note:"インスピレーションを与える" },
    { id:"v214", category:"arts",     word:"subtle",           note:"微妙な・繊細な" },
    { id:"v215", category:"arts",     word:"resonate",         note:"心に響く・共鳴する" },
    { id:"v216", category:"arts",     word:"masterpiece",      note:"傑作" },
    { id:"v217", category:"arts",     word:"genre",            note:"ジャンル" },
    { id:"v218", category:"arts",     word:"symbolize",        note:"象徴する" },
    { id:"v219", category:"arts",     word:"profound (impact)",note:"深い（影響）" },
    { id:"v220", category:"arts",     word:"innovative",       note:"革新的な・新しい発想の" },
    { id:"v221", category:"nature",   word:"ecosystem",        note:"生態系" },
    { id:"v222", category:"nature",   word:"biodiversity",     note:"生物多様性" },
    { id:"v223", category:"nature",   word:"deforestation",    note:"森林破壊" },
    { id:"v224", category:"nature",   word:"renewable",        note:"再生可能な" },
    { id:"v225", category:"nature",   word:"habitat",          note:"生息地" },
    { id:"v226", category:"nature",   word:"flourish",         note:"繁栄する・生き生きとする" },
    { id:"v227", category:"nature",   word:"erosion",          note:"侵食・浸食" },
    { id:"v228", category:"nature",   word:"conservation",     note:"保護・自然保護" },
    { id:"v229", category:"nature",   word:"catastrophic",     note:"壊滅的な・大惨事の" },
    { id:"v230", category:"nature",   word:"pristine",         note:"手つかずの・清潔な" },
    { id:"v231", category:"nature",   word:"abundant",         note:"豊富な" },
    { id:"v232", category:"nature",   word:"phenomenon",       note:"現象" },
    { id:"v233", category:"nature",   word:"turbulent",        note:"激しい・混乱した" },
    { id:"v234", category:"nature",   word:"arid",             note:"乾燥した・不毛な" },
    { id:"v235", category:"nature",   word:"lush",             note:"青々とした・豊かな" },
    { id:"v236", category:"money",    word:"afford",           note:"〜する余裕がある" },
    { id:"v237", category:"money",    word:"invest",           note:"投資する" },
    { id:"v238", category:"money",    word:"budget",           note:"予算・やりくりする" },
    { id:"v239", category:"money",    word:"frugal",           note:"倹約的な・質素な" },
    { id:"v240", category:"money",    word:"fluctuate",        note:"変動する" },
    { id:"v241", category:"money",    word:"inflation",        note:"インフレーション" },
    { id:"v242", category:"money",    word:"revenue",          note:"収益・歳入" },
    { id:"v243", category:"money",    word:"debt",             note:"借金・負債" },
    { id:"v244", category:"money",    word:"recession",        note:"景気後退" },
    { id:"v245", category:"money",    word:"prosperous",       note:"繁栄した・裕福な" },
    { id:"v246", category:"money",    word:"transaction",      note:"取引・処理" },
    { id:"v247", category:"money",    word:"subsidize",        note:"補助金を出す" },
    { id:"v248", category:"money",    word:"expenditure",      note:"支出・経費" },
    { id:"v249", category:"money",    word:"entrepreneur",     note:"起業家" },
    { id:"v250", category:"money",    word:"yield",            note:"利益をもたらす・産出する" },
    { id:"v251", category:"language", word:"articulate (adj)", note:"明瞭に話せる・明確な" },
    { id:"v252", category:"language", word:"paraphrase",       note:"言い換える" },
    { id:"v253", category:"language", word:"elaborate",        note:"詳しく説明する" },
    { id:"v254", category:"language", word:"coherent",         note:"一貫した・筋の通った" },
    { id:"v255", category:"language", word:"ambiguous",        note:"あいまいな・多義的な" },
    { id:"v256", category:"language", word:"concise",          note:"簡潔な" },
    { id:"v257", category:"language", word:"fluent",           note:"流暢な" },
    { id:"v258", category:"language", word:"idiom",            note:"慣用句・イディオム" },
    { id:"v259", category:"language", word:"tone",             note:"口調・トーン" },
    { id:"v260", category:"language", word:"rhetoric",         note:"修辞法・言葉の技術" },
    { id:"v261", category:"language", word:"persuasive",       note:"説得力のある" },
    { id:"v262", category:"language", word:"colloquial",       note:"口語的な・日常会話の" },
    { id:"v263", category:"language", word:"nuanced",          note:"ニュアンスのある・微妙な" },
    { id:"v264", category:"language", word:"convey",           note:"伝える" },
    { id:"v265", category:"language", word:"register",         note:"言語レジスター・文体の格式" },
    { id:"v266", category:"advanced", word:"predominantly",    note:"主として・圧倒的に" },
    { id:"v267", category:"advanced", word:"inevitably",       note:"必然的に・避けられなく" },
    { id:"v268", category:"advanced", word:"inherently",       note:"本質的に・生まれつき" },
    { id:"v269", category:"advanced", word:"consequently",     note:"その結果・したがって" },
    { id:"v270", category:"advanced", word:"nonetheless",      note:"それでもなお" },
    { id:"v271", category:"advanced", word:"albeit",           note:"〜ではあるが（文語）" },
    { id:"v272", category:"advanced", word:"whereby",          note:"それによって（文語）" },
    { id:"v273", category:"advanced", word:"paradigm",         note:"パラダイム・基本的な考え方の枠組み" },
    { id:"v274", category:"advanced", word:"analogous",        note:"類似した・相似の" },
    { id:"v275", category:"advanced", word:"meticulous",       note:"細心の注意を払う・几帳面な" },
    { id:"v276", category:"advanced", word:"ubiquitous",       note:"至る所にある・偏在する" },
    { id:"v277", category:"advanced", word:"dichotomy",        note:"二項対立・二分法" },
    { id:"v278", category:"advanced", word:"pragmatic",        note:"実用的な・現実的な" },
    { id:"v279", category:"advanced", word:"ambivalent",       note:"相反する感情を持つ" },
    { id:"v280", category:"advanced", word:"perpetuate",       note:"永続させる・〜を続ける" },
    { id:"v281", category:"advanced", word:"catalyst",         note:"触媒・変化をもたらすもの" },
    { id:"v282", category:"advanced", word:"eloquent",         note:"雄弁な・表現力豊かな" },
    { id:"v283", category:"advanced", word:"scrutinize",       note:"精査する・詳しく調べる" },
    { id:"v284", category:"advanced", word:"mitigate",         note:"緩和する・軽減する" },
    { id:"v285", category:"advanced", word:"encompass",        note:"包含する・含む" },
    { id:"v286", category:"advanced", word:"discrepancy",      note:"食い違い・矛盾" },
    { id:"v287", category:"advanced", word:"substantiate",     note:"裏付ける・証明する" },
    { id:"v288", category:"advanced", word:"multifaceted",     note:"多面的な" },
    { id:"v289", category:"advanced", word:"entail",           note:"〜を伴う・必要とする" },
    { id:"v290", category:"advanced", word:"juxtapose",        note:"並べて対比する" },
    { id:"v291", category:"advanced", word:"deteriorate",      note:"悪化する・劣化する" },
    { id:"v292", category:"advanced", word:"unprecedented",    note:"前例のない" },
    { id:"v293", category:"advanced", word:"counterintuitive", note:"直感に反する" },
    { id:"v294", category:"advanced", word:"extrapolate",      note:"推測する・外挿する" },
    { id:"v295", category:"advanced", word:"pervasive",        note:"広く行き渡った・蔓延した" },
    { id:"v296", category:"advanced", word:"ostensibly",       note:"表向きは・一見したところ" },
    { id:"v297", category:"advanced", word:"corroborate",      note:"裏付ける・確証する" },
    { id:"v298", category:"advanced", word:"transient",        note:"一時的な・はかない" },
    { id:"v299", category:"advanced", word:"conjecture",       note:"推測・憶測" },
    { id:"v300", category:"advanced", word:"rhetoric",         note:"修辞・説得の技術" },
    { id:"sec1",  category:"security", word:"vulnerability",              note:"脆弱性・セキュリティ上の弱点" },
    { id:"sec2",  category:"security", word:"exploit",                    note:"脆弱性を突く攻撃（コード）・悪用する" },
    { id:"sec3",  category:"security", word:"malware",                    note:"マルウェア・悪意あるソフトウェア" },
    { id:"sec4",  category:"security", word:"ransomware",                 note:"ランサムウェア・身代金要求型ウイルス" },
    { id:"sec5",  category:"security", word:"phishing",                   note:"フィッシング詐欺" },
    { id:"sec6",  category:"security", word:"spear phishing",             note:"標的型フィッシング（特定個人を狙う）" },
    { id:"sec7",  category:"security", word:"breach",                     note:"（データ）侵害・流出" },
    { id:"sec8",  category:"security", word:"data breach",                note:"データ漏洩・情報流出" },
    { id:"sec9",  category:"security", word:"encryption",                 note:"暗号化" },
    { id:"sec10", category:"security", word:"decryption",                 note:"復号・暗号解除" },
    { id:"sec11", category:"security", word:"authentication",             note:"認証" },
    { id:"sec12", category:"security", word:"authorization",              note:"認可・権限付与" },
    { id:"sec13", category:"security", word:"credentials",                note:"認証情報（ID・パスワード等）" },
    { id:"sec14", category:"security", word:"firewall",                   note:"ファイアウォール" },
    { id:"sec15", category:"security", word:"patch",                      note:"パッチ・修正プログラム" },
    { id:"sec16", category:"security", word:"zero-day",                   note:"ゼロデイ（未修正の脆弱性）" },
    { id:"sec17", category:"security", word:"threat",                     note:"脅威" },
    { id:"sec18", category:"security", word:"threat actor",               note:"攻撃者・脅威の主体" },
    { id:"sec19", category:"security", word:"attack vector",              note:"攻撃経路・侵入経路" },
    { id:"sec20", category:"security", word:"attack surface",             note:"攻撃対象領域" },
    { id:"sec21", category:"security", word:"payload",                    note:"ペイロード（攻撃の実行部分）" },
    { id:"sec22", category:"security", word:"backdoor",                   note:"バックドア（不正な裏口アクセス）" },
    { id:"sec23", category:"security", word:"rootkit",                    note:"ルートキット（侵入を隠す不正ツール）" },
    { id:"sec24", category:"security", word:"trojan",                     note:"トロイの木馬" },
    { id:"sec25", category:"security", word:"worm",                       note:"ワーム（自己増殖型マルウェア）" },
    { id:"sec26", category:"security", word:"spyware",                    note:"スパイウェア" },
    { id:"sec27", category:"security", word:"botnet",                     note:"ボットネット（乗っ取られた端末の集団）" },
    { id:"sec28", category:"security", word:"DDoS attack",                note:"DDoS攻撃（分散型サービス妨害）" },
    { id:"sec29", category:"security", word:"brute force attack",         note:"総当たり攻撃" },
    { id:"sec30", category:"security", word:"SQL injection",              note:"SQLインジェクション" },
    { id:"sec31", category:"security", word:"cross-site scripting (XSS)", note:"クロスサイトスクリプティング" },
    { id:"sec32", category:"security", word:"social engineering",         note:"ソーシャルエンジニアリング（人を騙す攻撃）" },
    { id:"sec33", category:"security", word:"penetration testing",        note:"ペネトレーションテスト（侵入テスト）" },
    { id:"sec34", category:"security", word:"pen test",                   note:"ペンテスト（侵入テストの略）" },
    { id:"sec35", category:"security", word:"red team",                   note:"レッドチーム（攻撃側の演習チーム）" },
    { id:"sec36", category:"security", word:"blue team",                  note:"ブルーチーム（防御側のチーム）" },
    { id:"sec37", category:"security", word:"incident response",          note:"インシデント対応" },
    { id:"sec38", category:"security", word:"mitigation",                 note:"緩和・被害軽減策" },
    { id:"sec39", category:"security", word:"remediation",                note:"修復・是正" },
    { id:"sec40", category:"security", word:"hardening",                  note:"堅牢化（セキュリティ強化）" },
    { id:"sec41", category:"security", word:"sandbox",                    note:"サンドボックス（隔離実行環境）" },
    { id:"sec42", category:"security", word:"quarantine",                 note:"隔離（感染ファイルの）" },
    { id:"sec43", category:"security", word:"antivirus",                  note:"アンチウイルス・ウイルス対策ソフト" },
    { id:"sec44", category:"security", word:"endpoint",                   note:"エンドポイント（端末）" },
    { id:"sec45", category:"security", word:"endpoint security",          note:"エンドポイントセキュリティ" },
    { id:"sec46", category:"security", word:"multi-factor authentication (MFA)", note:"多要素認証" },
    { id:"sec47", category:"security", word:"two-factor authentication (2FA)",   note:"二段階認証" },
    { id:"sec48", category:"security", word:"single sign-on (SSO)",       note:"シングルサインオン" },
    { id:"sec49", category:"security", word:"least privilege",            note:"最小権限の原則" },
    { id:"sec50", category:"security", word:"privilege escalation",       note:"権限昇格（不正な権限取得）" },
    { id:"sec51", category:"security", word:"access control",             note:"アクセス制御" },
    { id:"sec52", category:"security", word:"identity management",        note:"ID管理" },
    { id:"sec53", category:"security", word:"hashing",                    note:"ハッシュ化" },
    { id:"sec54", category:"security", word:"salt",                       note:"ソルト（ハッシュ強化用のランダム値）" },
    { id:"sec55", category:"security", word:"public key",                 note:"公開鍵" },
    { id:"sec56", category:"security", word:"private key",                note:"秘密鍵" },
    { id:"sec57", category:"security", word:"certificate",                note:"証明書（電子証明書）" },
    { id:"sec58", category:"security", word:"SSL / TLS",                  note:"SSL/TLS（通信暗号化プロトコル）" },
    { id:"sec59", category:"security", word:"VPN",                        note:"VPN（仮想プライベートネットワーク）" },
    { id:"sec60", category:"security", word:"proxy",                      note:"プロキシ（中継サーバー）" },
    { id:"sec61", category:"security", word:"packet",                     note:"パケット（データの送受信単位）" },
    { id:"sec62", category:"security", word:"intrusion detection system (IDS)", note:"侵入検知システム" },
    { id:"sec63", category:"security", word:"intrusion prevention system (IPS)", note:"侵入防止システム" },
    { id:"sec64", category:"security", word:"SIEM",                       note:"SIEM（セキュリティ情報イベント管理）" },
    { id:"sec65", category:"security", word:"log",                        note:"ログ・記録" },
    { id:"sec66", category:"security", word:"audit",                      note:"監査" },
    { id:"sec67", category:"security", word:"compliance",                 note:"コンプライアンス・法令遵守" },
    { id:"sec68", category:"security", word:"governance",                 note:"ガバナンス・統制" },
    { id:"sec69", category:"security", word:"risk assessment",            note:"リスク評価" },
    { id:"sec70", category:"security", word:"threat intelligence",        note:"脅威インテリジェンス" },
    { id:"sec71", category:"security", word:"vulnerability assessment",   note:"脆弱性評価" },
    { id:"sec72", category:"security", word:"security posture",           note:"セキュリティ態勢" },
    { id:"sec73", category:"security", word:"zero trust",                 note:"ゼロトラスト（何も信頼しない前提のモデル）" },
    { id:"sec74", category:"security", word:"spoofing",                   note:"なりすまし・偽装" },
    { id:"sec75", category:"security", word:"man-in-the-middle (MITM)",   note:"中間者攻撃" },
    { id:"sec76", category:"security", word:"eavesdropping",              note:"盗聴" },
    { id:"sec77", category:"security", word:"sniffing",                   note:"スニッフィング（通信傍受）" },
    { id:"sec78", category:"security", word:"keylogger",                  note:"キーロガー（入力記録型スパイ）" },
    { id:"sec79", category:"security", word:"obfuscation",                note:"難読化（コードを読みにくくする）" },
    { id:"sec80", category:"security", word:"anomaly detection",          note:"異常検知" },
    { id:"sec81", category:"security", word:"false positive",             note:"誤検知（実際は問題ない検知）" },
    { id:"sec82", category:"security", word:"false negative",             note:"検知漏れ（見逃し）" },
    { id:"sec83", category:"security", word:"containment",                note:"封じ込め（被害拡大の防止）" },
    { id:"sec84", category:"security", word:"air gap",                    note:"エアギャップ（ネット隔離）" },
    { id:"sec85", category:"security", word:"honeypot",                   note:"ハニーポット（おとりシステム）" },
    { id:"sec86", category:"security", word:"data integrity",             note:"データ完全性" },
    { id:"sec87", category:"security", word:"confidentiality",            note:"機密性" },
    { id:"sec88", category:"security", word:"availability",               note:"可用性" },
    { id:"sec89", category:"security", word:"redundancy",                 note:"冗長性（バックアップ的な備え）" },
    { id:"sec90", category:"security", word:"disaster recovery",          note:"災害復旧" },
    { id:"sec91", category:"security", word:"business continuity",        note:"事業継続" },
    { id:"sec92", category:"security", word:"secure coding",              note:"セキュアコーディング" },
    { id:"sec93", category:"security", word:"code review",                note:"コードレビュー" },
    { id:"sec94", category:"security", word:"supply chain attack",        note:"サプライチェーン攻撃" },
    { id:"sec95", category:"security", word:"insider threat",             note:"内部脅威（内部者によるリスク）" },
    { id:"sec96", category:"security", word:"data loss prevention (DLP)", note:"データ漏洩防止" },
    { id:"sec97", category:"security", word:"tokenization",               note:"トークン化（機密データの置換）" },
    { id:"sec98", category:"security", word:"session hijacking",          note:"セッションハイジャック" },
    { id:"sec99", category:"security", word:"credential stuffing",        note:"クレデンシャルスタッフィング（流出ID悪用）" },
    { id:"sec100",category:"security", word:"security breach notification",note:"セキュリティ侵害通知" },
    { id:"p1",  category:"👶 Parenting", word:"breastfeed",              note:"母乳で育てる" },
    { id:"p2",  category:"👶 Parenting", word:"formula (milk)",           note:"粉ミルク・人工乳" },
    { id:"p3",  category:"👶 Parenting", word:"latch (on)",               note:"（赤ちゃんが）おっぱいに吸い付く" },
    { id:"p4",  category:"👶 Parenting", word:"wean",                     note:"離乳する・卒乳する" },
    { id:"p5",  category:"👶 Parenting", word:"solid food",               note:"離乳食・固形食" },
    { id:"p6",  category:"👶 Parenting", word:"baby-led weaning",         note:"赤ちゃん主導の離乳食" },
    { id:"p7",  category:"👶 Parenting", word:"swaddle",                  note:"おくるみで包む" },
    { id:"p8",  category:"👶 Parenting", word:"soothe",                   note:"なだめる・落ち着かせる" },
    { id:"p9",  category:"👶 Parenting", word:"colicky",                  note:"疝痛（コリック）のある・よく泣く" },
    { id:"p10", category:"👶 Parenting", word:"nap",                      note:"昼寝（をする）" },
    { id:"p11", category:"👶 Parenting", word:"sleep regression",         note:"睡眠退行（急に寝なくなる時期）" },
    { id:"p12", category:"👶 Parenting", word:"teething",                 note:"歯が生えてくること" },
    { id:"p13", category:"👶 Parenting", word:"diaper rash",              note:"おむつかぶれ" },
    { id:"p14", category:"👶 Parenting", word:"burp (v)",                 note:"げっぷをさせる" },
    { id:"p15", category:"👶 Parenting", word:"tummy time",               note:"うつ伏せ練習（首の筋肉強化）" },
    { id:"p16", category:"👶 Parenting", word:"sleep through the night",  note:"夜通し寝る" },
    { id:"p17", category:"👶 Parenting", word:"co-sleeping",              note:"添い寝" },
    { id:"p18", category:"👶 Parenting", word:"pacifier",                 note:"おしゃぶり" },
    { id:"p19", category:"👶 Parenting", word:"stroller",                 note:"ベビーカー" },
    { id:"p20", category:"👶 Parenting", word:"swaddle blanket",          note:"おくるみ" },
    { id:"p21", category:"🌱 Development", word:"milestone",              note:"発達の節目・マイルストーン" },
    { id:"p22", category:"🌱 Development", word:"crawl",                  note:"ハイハイする" },
    { id:"p23", category:"🌱 Development", word:"pull up (to stand)",     note:"つかまり立ちをする" },
    { id:"p24", category:"🌱 Development", word:"toddle",                 note:"よちよち歩く" },
    { id:"p25", category:"🌱 Development", word:"fine motor skills",      note:"手先の細かい動き" },
    { id:"p26", category:"🌱 Development", word:"gross motor skills",     note:"全身運動・大きな動き" },
    { id:"p27", category:"🌱 Development", word:"language development",   note:"言語発達" },
    { id:"p28", category:"🌱 Development", word:"babble",                 note:"喃語を言う・ぶつぶつ言う" },
    { id:"p29", category:"🌱 Development", word:"developmental delay",    note:"発達の遅れ" },
    { id:"p30", category:"🌱 Development", word:"sensory processing",     note:"感覚処理" },
    { id:"p31", category:"🌱 Development", word:"object permanence",      note:"対象の永続性（見えなくても存在する）" },
    { id:"p32", category:"🌱 Development", word:"separation anxiety",     note:"分離不安" },
    { id:"p33", category:"🌱 Development", word:"stranger anxiety",       note:"人見知り" },
    { id:"p34", category:"🌱 Development", word:"tantrum",                note:"かんしゃく" },
    { id:"p35", category:"🌱 Development", word:"self-regulation",        note:"自己調整・感情コントロール" },
    { id:"p36", category:"🌱 Development", word:"attachment",             note:"愛着（親子の絆）" },
    { id:"p37", category:"🌱 Development", word:"secure attachment",      note:"安定した愛着" },
    { id:"p38", category:"🌱 Development", word:"curiosity",              note:"好奇心" },
    { id:"p39", category:"🌱 Development", word:"imaginative play",       note:"ごっこ遊び・想像的な遊び" },
    { id:"p40", category:"🌱 Development", word:"vocabulary spurt",       note:"語彙の急増期" },
    { id:"p41", category:"💗 Parenting Life", word:"exhausted",           note:"疲れ果てた" },
    { id:"p42", category:"💗 Parenting Life", word:"unconditional love",  note:"無条件の愛" },
    { id:"p43", category:"💗 Parenting Life", word:"bond with",           note:"〜と絆を深める" },
    { id:"p44", category:"💗 Parenting Life", word:"cherish every moment",note:"一瞬一瞬を大切にする" },
    { id:"p45", category:"💗 Parenting Life", word:"postpartum",          note:"産後の" },
    { id:"p46", category:"💗 Parenting Life", word:"postpartum depression",note:"産後うつ" },
    { id:"p47", category:"💗 Parenting Life", word:"mom guilt",           note:"ママとしての罪悪感" },
    { id:"p48", category:"💗 Parenting Life", word:"self-care",           note:"自分自身のケア" },
    { id:"p49", category:"💗 Parenting Life", word:"support system",      note:"サポート体制・頼れる人たち" },
    { id:"p50", category:"💗 Parenting Life", word:"resilient",           note:"折れない・回復力のある" },
    { id:"p51", category:"💗 Parenting Life", word:"it takes a village",  note:"子育ては村全体でするもの" },
    { id:"p52", category:"💗 Parenting Life", word:"nurture",             note:"育てる・養育する" },
    { id:"p53", category:"💗 Parenting Life", word:"sacrifice",           note:"犠牲にする・自己犠牲" },
    { id:"p54", category:"💗 Parenting Life", word:"patience",            note:"忍耐・辛抱" },
    { id:"p55", category:"💗 Parenting Life", word:"instinct",            note:"本能・直感" },
    { id:"p56", category:"💗 Parenting Life", word:"go with the flow",    note:"流れに身を任せる" },
    { id:"p57", category:"💗 Parenting Life", word:"appreciate",          note:"ありがたいと思う" },
    { id:"p58", category:"💗 Parenting Life", word:"overwhelmed",         note:"手に負えないほど大変な" },
    { id:"p59", category:"💗 Parenting Life", word:"rewarding",           note:"やりがいのある" },
    { id:"p60", category:"💗 Parenting Life", word:"burnout",             note:"燃え尽き症候群（育児版）" },
    { id:"p61", category:"🏫 Childcare", word:"daycare",                  note:"保育園・託児所" },
    { id:"p62", category:"🏫 Childcare", word:"nursery school",           note:"保育園・ナーサリー" },
    { id:"p63", category:"🏫 Childcare", word:"kindergarten",             note:"幼稚園" },
    { id:"p64", category:"🏫 Childcare", word:"drop off",                 note:"送り届ける" },
    { id:"p65", category:"🏫 Childcare", word:"pick up",                  note:"迎えに行く" },
    { id:"p66", category:"🏫 Childcare", word:"settling in",              note:"慣らし保育・新環境に慣れること" },
    { id:"p67", category:"🏫 Childcare", word:"caregiver",                note:"保育者・介護者" },
    { id:"p68", category:"🏫 Childcare", word:"play-based learning",      note:"遊びを通した学び" },
    { id:"p69", category:"🏫 Childcare", word:"socialization",            note:"社会化・他の子との関わり" },
    { id:"p70", category:"🏫 Childcare", word:"screen time",              note:"スクリーンタイム" },
    { id:"p71", category:"🏫 Childcare", word:"outdoor play",             note:"外遊び" },
    { id:"p72", category:"🏫 Childcare", word:"potty training",           note:"トイレトレーニング" },
    { id:"p73", category:"🏫 Childcare", word:"discipline",               note:"しつけ・規律" },
    { id:"p74", category:"🏫 Childcare", word:"positive reinforcement",   note:"褒めて伸ばす・肯定的強化" },
    { id:"p75", category:"🏫 Childcare", word:"consistent",               note:"一貫した" },
    { id:"p76", category:"🏫 Childcare", word:"boundary",                 note:"境界線・ルール" },
    { id:"p77", category:"🏫 Childcare", word:"time-out",                 note:"タイムアウト（クールダウンの時間）" },
    { id:"p78", category:"🏫 Childcare", word:"praise",                   note:"褒める・称賛" },
    { id:"p79", category:"🏫 Childcare", word:"routine",                  note:"日課・生活リズム" },
    { id:"p80", category:"🏫 Childcare", word:"independence",             note:"自立・自主性" },
  ],
};

const LEVEL_COLORS = {
  B1: { bg:"#dbeafe", text:"#1d4ed8", border:"#93c5fd" },
  B2: { bg:"#dcfce7", text:"#15803d", border:"#86efac" },
  C1: { bg:"#fef3c7", text:"#b45309", border:"#fcd34d" },
  C2: { bg:"#fce7f3", text:"#be185d", border:"#f9a8d4" },
};

const CAT_META = {
  travel:    { label:"✈️ Travel",         color:"#0ea5e9" },
  daily:     { label:"🌿 Daily Life",     color:"#10b981" },
  work:      { label:"💼 Work",           color:"#8b5cf6" },
  opinion:   { label:"🧠 Opinions",       color:"#f59e0b" },
  social:    { label:"🤝 Social",         color:"#ec4899" },
  society:   { label:"🌍 Society",        color:"#ef4444" },
  education: { label:"🎓 Education",      color:"#6366f1" },
  emotion:   { label:"💭 Emotions",       color:"#f97316" },
  food:      { label:"🍽️ Food",          color:"#84cc16" },
  health:    { label:"🏃 Health",         color:"#14b8a6" },
  tech:      { label:"💡 Tech",           color:"#64748b" },
  arts:      { label:"🎨 Arts",           color:"#a855f7" },
  nature:    { label:"🌱 Nature",         color:"#22c55e" },
  money:     { label:"💰 Money",          color:"#eab308" },
  language:  { label:"🗣️ Language",      color:"#06b6d4" },
  advanced:  { label:"✨ Advanced",       color:"#1e293b" },
  security:  { label:"🔐 IT & Security", color:"#dc2626" },
  "👶 Parenting":   { label:"👶 Parenting",     color:"#f472b6" },
  "🌱 Development": { label:"🌱 Development",   color:"#4ade80" },
  "💗 Parenting Life": { label:"💗 Parenting Life", color:"#fb7185" },
  "🏫 Childcare":   { label:"🏫 Childcare",     color:"#60a5fa" },
};

const STORAGE_KEY = "et4_data";
const MASTERED_KEY = "et4_mastered";

function loadData() {
  try { const r = localStorage.getItem(STORAGE_KEY); if(r) return JSON.parse(r); } catch {}
  return null;
}
function loadMastered() {
  try { const r = localStorage.getItem(MASTERED_KEY); if(r) return JSON.parse(r); } catch {}
  return {};
}

export default function App() {
  const [tab, setTab] = useState("structures");
  const [data, setData] = useState(() => loadData() || initialData);
  const [mastered, setMastered] = useState(() => loadMastered());
  const [vocabFilter, setVocabFilter] = useState("all");
  const [levelFilter, setLevelFilter] = useState("all");
  const [masteredFilter, setMasteredFilter] = useState("all");
  const [showAddVocab, setShowAddVocab] = useState(false);
  const [showAddStruct, setShowAddStruct] = useState(false);
  const [newWord, setNewWord] = useState({ word:"", note:"", category:"travel" });
  const [newStruct, setNewStruct] = useState({ level:"B1", text:"", ja:"" });

  useEffect(() => { localStorage.setItem(STORAGE_KEY, JSON.stringify(data)); }, [data]);
  useEffect(() => { localStorage.setItem(MASTERED_KEY, JSON.stringify(mastered)); }, [mastered]);

  const toggle = (id) => setMastered(m => ({ ...m, [id]: !m[id] }));

  const addVocab = () => {
    if (!newWord.word.trim()) return;
    setData(d => ({ ...d, vocab: [...d.vocab, { id:"v"+Date.now(), ...newWord }] }));
    setNewWord({ word:"", note:"", category:"travel" });
    setShowAddVocab(false);
  };
  const addStruct = () => {
    if (!newStruct.text.trim()) return;
    setData(d => ({ ...d, structures: [...d.structures, { id:"s"+Date.now(), ...newStruct }] }));
    setNewStruct({ level:"B1", text:"", ja:"" });
    setShowAddStruct(false);
  };

  const sm = data.structures.filter(s => mastered[s.id]).length;
  const vm = data.vocab.filter(v => mastered[v.id]).length;

  const filteredStructures = data.structures.filter(s => {
    if (levelFilter !== "all" && s.level !== levelFilter) return false;
    if (masteredFilter === "done" && !mastered[s.id]) return false;
    if (masteredFilter === "todo" && mastered[s.id]) return false;
    return true;
  });

  const filteredVocab = data.vocab.filter(v => vocabFilter === "all" || v.category === vocabFilter);

  return (
    <div style={{ fontFamily:"'Noto Sans JP',sans-serif", maxWidth:480, margin:"0 auto", minHeight:"100vh", background:"#f8fafc" }}>
      <link href="https://fonts.googleapis.com/css2?family=Noto+Sans+JP:wght@400;500;700&family=Space+Mono:wght@700&display=swap" rel="stylesheet"/>
      <div style={{ background:"linear-gradient(135deg,#1e293b,#334155)", color:"white", padding:"18px 16px 14px", position:"sticky", top:0, zIndex:10 }}>
        <div style={{ fontSize:10, letterSpacing:3, color:"#94a3b8", fontFamily:"'Space Mono',monospace" }}>ENGLISH TRACKER</div>
        <div style={{ fontSize:19, fontWeight:700, marginTop:2 }}>B1 → C2 Learning Log</div>
        <div style={{ display:"flex", gap:12, marginTop:10 }}>
          <StatPill label="STRUCTURES" done={sm} total={data.structures.length} color="#60a5fa"/>
          <StatPill label="VOCAB" done={vm} total={data.vocab.length} color="#34d399"/>
        </div>
      </div>
      <div style={{ display:"flex", background:"white", borderBottom:"1px solid #e2e8f0", position:"sticky", top:108, zIndex:9 }}>
        {[["structures","📐 構文"],["vocab","📖 単語"]].map(([t,label]) => (
          <button key={t} onClick={() => setTab(t)} style={{
            flex:1, padding:"11px 0", border:"none", background:"none", cursor:"pointer",
            fontWeight: tab===t?700:400, fontSize:14, fontFamily:"'Noto Sans JP',sans-serif",
            color: tab===t?"#1e293b":"#94a3b8",
            borderBottom: tab===t?"2.5px solid #1e293b":"2.5px solid transparent"
          }}>{label}</button>
        ))}
      </div>
      <div style={{ padding:"12px 12px 80px" }}>
        {tab === "structures" && <>
          <div style={{ display:"flex", gap:7, marginBottom:8, flexWrap:"wrap" }}>
            {["all","B1","B2","C1","C2"].map(l => {
              const lc = LEVEL_COLORS[l];
              const active = levelFilter === l;
              return <Chip key={l} label={l==="all"?"All":l} active={active}
                color={lc?.text||"#475569"} bg={active&&lc?lc.bg:undefined} border={active&&lc?lc.border:undefined}
                onClick={() => setLevelFilter(l)} />;
            })}
          </div>
          <div style={{ display:"flex", gap:7, marginBottom:12 }}>
            {[["all","すべて"],["todo","未達成"],["done","✓マスター済"]].map(([v,label]) => (
              <Chip key={v} label={label} active={masteredFilter===v} color="#475569" onClick={() => setMasteredFilter(v)} />
            ))}
          </div>
          {filteredStructures.map(s => {
            const lc = LEVEL_COLORS[s.level];
            const done = !!mastered[s.id];
            return (
              <div key={s.id} onClick={() => toggle(s.id)} style={{
                background:"white", borderRadius:12, padding:"12px 14px", marginBottom:8,
                display:"flex", alignItems:"flex-start", gap:12,
                boxShadow:"0 1px 3px rgba(0,0,0,.07)", cursor:"pointer",
                border: done?"1.5px solid #bbf7d0":"1.5px solid #f1f5f9",
                opacity: done?0.7:1, transition:"all .15s"
              }}>
                <Checkbox checked={done}/>
                <div style={{ flex:1 }}>
                  <span style={{ display:"inline-block", fontSize:10, background:lc.bg, color:lc.text, border:`1px solid ${lc.border}`, borderRadius:4, padding:"1px 7px", fontWeight:700, fontFamily:"'Space Mono',monospace", marginBottom:5 }}>{s.level}</span>
                  <div style={{ fontSize:14, color:done?"#94a3b8":"#1e293b", textDecoration:done?"line-through":"none", lineHeight:1.5, fontWeight:500 }}>{s.text}</div>
                  {s.ja && <div style={{ fontSize:12, color:"#64748b", marginTop:4, lineHeight:1.5 }}>🇯🇵 {s.ja}</div>}
                </div>
              </div>
            );
          })}
          <button onClick={() => setShowAddStruct(true)} style={addBtnStyle}>+ 構文を追加</button>
        </>}
        {tab === "vocab" && <>
          <div style={{ display:"flex", gap:7, marginBottom:12, flexWrap:"wrap" }}>
            <Chip label="All" active={vocabFilter==="all"} color="#475569" onClick={() => setVocabFilter("all")}/>
            {Object.entries(CAT_META).map(([k,v]) => (
              <Chip key={k} label={v.label} active={vocabFilter===k} color={v.color} onClick={() => setVocabFilter(k)}/>
            ))}
          </div>
          {Object.entries(CAT_META)
            .filter(([k]) => vocabFilter==="all" || vocabFilter===k)
            .map(([catKey, cm]) => {
              const words = filteredVocab.filter(v => v.category===catKey);
              if (!words.length) return null;
              return (
                <div key={catKey} style={{ marginBottom:16 }}>
                  <div style={{ fontSize:11, fontWeight:700, color:cm.color, letterSpacing:1, marginBottom:6, paddingLeft:4 }}>{cm.label.toUpperCase()}</div>
                  {words.map(v => {
                    const done = !!mastered[v.id];
                    return (
                      <div key={v.id} onClick={() => toggle(v.id)} style={{
                        background:"white", borderRadius:12, padding:"10px 14px", marginBottom:7,
                        display:"flex", alignItems:"center", gap:12,
                        boxShadow:"0 1px 3px rgba(0,0,0,.07)", cursor:"pointer",
                        border: done?"1.5px solid #bbf7d0":"1.5px solid #f1f5f9",
                        opacity: done?0.65:1, transition:"all .15s"
                      }}>
                        <Checkbox checked={done} small/>
                        <div style={{ flex:1 }}>
                          <span style={{ fontWeight:700, fontSize:15, fontFamily:"'Space Mono',monospace", color:done?"#94a3b8":"#1e293b", textDecoration:done?"line-through":"none" }}>{v.word}</span>
                          {v.note && <div style={{ fontSize:12, color:"#64748b", marginTop:2 }}>{v.note}</div>}
                        </div>
                        <div style={{ width:7, height:7, borderRadius:"50%", background:cm.color, flexShrink:0 }}/>
                      </div>
                    );
                  })}
                </div>
              );
          })}
          <button onClick={() => setShowAddVocab(true)} style={addBtnStyle}>+ 単語を追加</button>
        </>}
      </div>
      {showAddStruct && (
        <Modal title="構文を追加" onClose={() => setShowAddStruct(false)} onSave={addStruct}>
          <Label>レベル</Label>
          <select value={newStruct.level} onChange={e => setNewStruct(s=>({...s,level:e.target.value}))} style={inputStyle}>
            {["B1","B2","C1","C2"].map(l => <option key={l}>{l}</option>)}
          </select>
          <Label>構文</Label>
          <input placeholder="e.g. Not only ... but also ..." value={newStruct.text} onChange={e => setNewStruct(s=>({...s,text:e.target.value}))} style={inputStyle}/>
          <Label>日本語訳・説明</Label>
          <input placeholder="e.g. 〜だけでなく〜も" value={newStruct.ja} onChange={e => setNewStruct(s=>({...s,ja:e.target.value}))} style={inputStyle}/>
        </Modal>
      )}
      {showAddVocab && (
        <Modal title="単語を追加" onClose={() => setShowAddVocab(false)} onSave={addVocab}>
          <Label>カテゴリー</Label>
          <select value={newWord.category} onChange={e => setNewWord(w=>({...w,category:e.target.value}))} style={inputStyle}>
            {Object.entries(CAT_META).map(([k,v]) => <option key={k} value={k}>{v.label}</option>)}
          </select>
          <Label>単語・フレーズ</Label>
          <input placeholder="e.g. breathtaking" value={newWord.word} onChange={e => setNewWord(w=>({...w,word:e.target.value}))} style={inputStyle}/>
          <Label>メモ（日本語OK）</Label>
          <input placeholder="e.g. 息をのむような" value={newWord.note} onChange={e => setNewWord(w=>({...w,note:e.target.value}))} style={inputStyle}/>
        </Modal>
      )}
    </div>
  );
}

function StatPill({ label, done, total, color }) {
  const pct = total ? Math.round(done/total*100) : 0;
  return (
    <div style={{ background:"rgba(255,255,255,.1)", borderRadius:8, padding:"6px 12px" }}>
      <div style={{ fontSize:9, color:"#94a3b8", letterSpacing:1 }}>{label}</div>
      <div style={{ display:"flex", alignItems:"center", gap:8, marginTop:3 }}>
        <div style={{ width:56, height:4, background:"rgba(255,255,255,.2)", borderRadius:2 }}>
          <div style={{ width:`${pct}%`, height:"100%", background:color, borderRadius:2, transition:"width .4s" }}/>
        </div>
        <span style={{ fontSize:11, color:"white", fontFamily:"'Space Mono',monospace" }}>{done}/{total}</span>
      </div>
    </div>
  );
}

function Chip({ label, active, color, bg, border, onClick }) {
  return (
    <button onClick={onClick} style={{
      padding:"5px 11px", borderRadius:20, cursor:"pointer", fontSize:12, fontFamily:"'Noto Sans JP',sans-serif",
      border: `1.5px solid ${active?(border||color):"#e2e8f0"}`,
      background: active?(bg||color+"18"):"white",
      color: active?color:"#64748b", fontWeight:active?700:400, transition:"all .15s"
    }}>{label}</button>
  );
}

function Checkbox({ checked, small }) {
  const size = small ? 20 : 22;
  return (
    <div style={{
      width:size, height:size, borderRadius:small?5:6, flexShrink:0,
      border: checked?"none":"2px solid #cbd5e1",
      background: checked?"#22c55e":"white",
      display:"flex", alignItems:"center", justifyContent:"center",
      fontSize: small?11:13, color:"white", marginTop: small?0:2
    }}>{checked?"✓":""}</div>
  );
}

function Modal({ title, onClose, onSave, children }) {
  return (
    <div style={{ position:"fixed", inset:0, background:"rgba(0,0,0,.4)", zIndex:100, display:"flex", alignItems:"flex-end" }}>
      <div style={{ background:"white", width:"100%", borderRadius:"20px 20px 0 0", padding:"24px 20px 40px", maxHeight:"80vh", overflowY:"auto" }}>
        <div style={{ fontWeight:700, fontSize:17, marginBottom:20 }}>{title}</div>
        {children}
        <div style={{ display:"flex", gap:10, marginTop:20 }}>
          <button onClick={onClose} style={{ flex:1, padding:"12px", borderRadius:10, border:"1.5px solid #e2e8f0", background:"white", cursor:"pointer", fontWeight:600, color:"#64748b", fontFamily:"'Noto Sans JP',sans-serif" }}>キャンセル</button>
          <button onClick={onSave} style={{ flex:1, padding:"12px", borderRadius:10, border:"none", background:"#1e293b", color:"white", cursor:"pointer", fontWeight:700, fontFamily:"'Noto Sans JP',sans-serif" }}>追加する</button>
        </div>
      </div>
    </div>
  );
}

const Label = ({ children }) => <label style={{ display:"block", fontSize:12, color:"#64748b", marginBottom:4, marginTop:14 }}>{children}</label>;
const inputStyle = { width:"100%", padding:"10px 12px", borderRadius:10, border:"1.5px solid #e2e8f0", fontSize:14, fontFamily:"'Noto Sans JP',sans-serif", outline:"none", boxSizing:"border-box" };
const addBtnStyle = { width:"100%", padding:"13px", marginTop:8, borderRadius:12, border:"1.5px dashed #cbd5e1", background:"white", cursor:"pointer", color:"#94a3b8", fontSize:14, fontWeight:600, fontFamily:"'Noto Sans JP',sans-serif" };
