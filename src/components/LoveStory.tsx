import { Reveal } from "./Reveal";

export default function LoveStory() {
  return (
    <Reveal className="bg-[url('/bot.svg')] bg-[length:full] bg-bottom bg-no-repeat bg-maroon-soft text-center px-6 py-20">
      <div className="mx-auto max-w-xl flex flex-col items-center gap-6">
        <h1 className="mt-2 font-serif text-4xl font-semibold text-maroon">بِسْمِ ٱللَّهِ ٱلرَّحْمَـٰنِ ٱلرَّحِيمِ </h1>
        <h1 className="text-lg font-medium font-mid text-gold font-arabic">وَمِنْ آيَاتِهِۦٓ أَنْ خَلَقَ لَكُم مِّنْ أَنفُسِكُمْ أَزْوَٰجًۭا لِّتَسْكُنُوٓا۟ إِلَيْهَا وَجَعَلَ بَيْنَكُم مَّوَدَّةًۭ وَرَحْمَةً ۚ إِنَّ فِى ذَٰلِكَ لَءَايَـٰتٍۢ لِّقَوْمٍۢ يَتَفَكَّرُونَ</h1>
        <p className="text-sm text-maroon-dark/80 italic tracking-wide">“Dan di antara tanda-tanda (kebesaran)-Nya ialah Dia menciptakan untukmu pasangan-pasangan dari jenismu sendiri, agar kamu merasa tenteram dan kasih sayang di antara kamu. Sesungguhnya pada yang demikian itu benar-benar terdapat tanda-tanda bagi kaum yang berpikir.”</p>
        <p className="text-sm text-maroon-dark/80 font-extrabold">(QS. Ar-Rum: 21)</p>
      </div>
    </Reveal>
  );
}
