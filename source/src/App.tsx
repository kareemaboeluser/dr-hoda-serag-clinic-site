import React, { useState } from 'react';
import horizon from './assets/horizon.jpg';

const SIGNS = [
  'مخك دايما معيشك في اللي كان واللي ماكانش واللي ممكن أو مش ممكن يكون.',
  'بتقلقي من كل حاجة وعلى كل حاجة.',
  'مش عارفة تعيشي اللحظة.',
  'الناس بتقوللك إنت ليه بتفكري كتير كدة وللا ما تكبري دماغك شوية.',
  'عندك دايما سيناريوهات شغالة زي شريط السينما قدامك، نفسك تفصل بقى!',
  'رغم إنك بتفكري في كل الاحتمالات وبتحسبي كل خطوة هتتعمل ومش هتتعمل، بس برضو مش بتتجرئي تنفذي اللي نفسك فيه عشان خايفة الدنيا تبوظ من حتة إنت مش عاملة حسابها.',
  'بطلتي تعملي الحاجات اللي نفسك تعمليها من كتر القلق والخوف.',
  'ما بقيتيش عارفة تستمتعي بحياتك من كتر ما انت مشغولة بالتفكير.',
  'حتى وانت في أجازة أو بتعملي حاجة المفروض تبسطك، مش عارفة تعيشي المود.',
  'بتفقدي تركيزك بسرعة رغم إنك بتفكري كتير.',
  'متأهبة دايما، وحاسة إن فيه مصيبة جاية قريب، والإحساس ده بقى طول الوقت.',
  'حاسة على طول إنك على وشك الانهيار.',
  'بتتعبي بسرعة وبتهنّجي.',
  'ما بقيتيش تعرفي تنامي، أو حتى لو نمتي بتحسي إن مخك ما فصلش.',
  'وقت النوم اتحول عندك من وقت الراحة والهدوء لوقت حرب وصراع نفسي.',
  'عندك على طول وجع وشد في رقبتك واكتافك رغم إنك مش بتعملي مجهود بدني يبرر ده!',
  'بيجيلك نوبات فزع أو نوبات من القلق أو الخوف الشديد نفسك تشوفيلها علاج.',
  'أوقات كتير بتحسي بضيق نفس ووجع في صدرك وتبقي مدركة تماما لدقات قلبك، ورحتي لدكاترة كتير وبيقولولك مفيش سبب عضوي يبرر ده.',
  'بتخافي من الموت أو عندك إحساس متكرر إنك على وشك الموت ومش عارفة ازاي تخلصي من الإحساس المزعج ده!',
  'عندك أفكار بتزن في دماغك عاملة زي الوسواس ومش عارفة توقفيها.',
];

const AR = (n: number) => String(n).padStart(2, '0');

export function App() {
  const [picked, setPicked] = useState<number[]>([]);
  const toggle = (i: number) =>
    setPicked((p) => (p.includes(i) ? p.filter((x) => x !== i) : [...p, i]));
  const count = picked.length;

  return (
    <div className="page">
      <header className="bar">
        <div className="wrap bar-in">
          <p className="bar-name">هدى سراج الدين</p>
          <p className="bar-spec">طب نفسي · العلاج المعرفي السلوكي</p>
        </div>
      </header>

      <section className="open wrap">
        <h1 className="lede">ازاي ممكن نفرح حتى لو عندنا اكتئاب؟!!</h1>
        <p className="intro">
          اسمي هدى سراج الدين، أنا هنا عشان أساعدك تتخلصي من الاكتئاب والقلق والمشاكل الاجتماعية.
          هدفي إنك تعيشي حياة أفضل وتشوفي الدنيا بالألوان.
        </p>
      </section>

      <figure className="band">
        <img src={horizon} alt="سماء غروب بدرجات البرتقالي والبنفسجي فوق سطح ماء هادئ." />
        <figcaption>
          صورة من ويكيميديا كومنز، رخصة <span className="lat-in">CC0</span> — ليست من العيادة. الغروب اللي في الصفحة دي هو
          «تشوفي الدنيا بالألوان».
        </figcaption>
      </figure>

      <section className="inv wrap">
        <div className="inv-head">
          <h2>عشرين علامة للقلق</h2>
          <p className="inv-note">بكلامها هي، من موقعها</p>
        </div>
        <p className="inv-how">
          علّمي على اللي بتنطبق عليكي. العدّاد تحت بيمشي لوحده، ومفيش حاجة بتتبعت في أي مكان.
          دي مش تشخيص — دي علامات، والتشخيص بيتعمل في جلسة.
        </p>
        <ol className="list">
          {SIGNS.map((s, i) => (
            <li key={i} className={picked.includes(i) ? 'on' : ''}>
              <button
                type="button"
                aria-pressed={picked.includes(i)}
                onClick={() => toggle(i)}
                className="row"
              >
                <span className="tick" aria-hidden="true" />
                <span className="num">{AR(i + 1)}</span>
                <span className="txt">{s}</span>
              </button>
            </li>
          ))}
        </ol>
        <div className="tally">
          <p className="tally-n" aria-live="polite">
            <span className="big">{AR(count)}</span>
            <span className="of">من ٢٠</span>
          </p>
          <p className="tally-say">
            {count === 0
              ? 'لسه ما علّمتيش على حاجة.'
              : count < 5
              ? 'حاجات قليلة. لو مضايقاكي، الكلام عنها بيساعد.'
              : 'لو كتير من دول بتنطبق عليكي، ابعتيلي.'}
          </p>
          {count > 0 && (
            <button type="button" className="reset" onClick={() => setPicked([])}>
              امسحي الاختيار
            </button>
          )}
        </div>
      </section>

      <section className="courses wrap">
        <h2 className="sec-h">الكورسين</h2>
        <article className="course">
          <p className="c-num">01</p>
          <div>
            <h3 className="lat">Back To Life</h3>
            <p className="c-tag">5 خطوات عشان تقضي على الاكتئاب وتعيشي حياتك بالألوان!</p>
          </div>
        </article>
        <article className="course">
          <p className="c-num">02</p>
          <div>
            <h3 className="lat">The Panic Attacker</h3>
            <p className="c-tag lat">Let go your fears and start breathing!</p>
            <p className="c-note">الكورس ده للناس اللي حضرت <span className="lat-in">Back To Life</span> لأنه مبني عليه.</p>
          </div>
        </article>
      </section>

      <section className="record wrap">
        <h2 className="sec-h">سيرتي، بكلامي</h2>
        <p className="rec">
          اتخرجت من كلية الطب جامعة عين شمس دفعة 2009، وحصلت على الماجستير في طب المخ والأعصاب
          والطب النفسي في 2013. اشتغلت كطبيب مقيم في قسم الأعصاب والطب النفسي في مستشفيات جامعة
          عين شمس من 2011 لحد 2013، وبعدها اخدت أجازة وركزت دراستي بشكل حر على العلاج المعرفي
          السلوكي للاكتئاب والقلق. بدأت شغل في مستشفى العباسية من 2015، في الأول كنت في قسم
          الأطفال ودلوقتي في قسم السيدات.
        </p>
      </section>

      <section className="contact">
        <div className="wrap contact-in">
          <div>
            <h2 className="sec-h light">للحجز والاستفسار</h2>
            <ul className="nums">
              <li><a href="tel:+201220055803" dir="ltr">0122 005 5803</a></li>
              <li><a href="tel:+201013297760" dir="ltr">0101 329 7760</a></li>
              <li><a href="tel:+201066732137" dir="ltr">0106 673 2137</a></li>
            </ul>
          </div>
          <div className="hours">
            <p className="h-l">الاتصال والواتساب</p>
            <p className="h-v">من الأحد – الخميس: 9ص – 5 م</p>
            <p className="h-l">الحجز باسم</p>
            <p className="h-v lat">Sahar Elkhouly</p>
          </div>
        </div>
      </section>

      <footer className="foot">
        <div className="wrap foot-in">
          <p className="f-name">هدى سراج الدين — طب نفسي</p>
          <p className="f-note">
            صفحة عرض غير رسمية لتصميم مقترح، وليست الموقع الرسمي. البيانات والعبارات منقولة من
            موقعها القديم.
          </p>
        </div>
      </footer>
    </div>
  );
}
