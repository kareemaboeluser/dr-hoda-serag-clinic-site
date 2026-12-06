import { useEffect } from 'react';
import leaves from './assets/leaves.jpg';
import portrait from './assets/hoda.jpg';
import clinicPhoto from './assets/clinic-front.jpg';

const FACTS = [
  { k: 'الميلاد', v: '١٩٨٦' },
  { k: 'التخرج', v: 'كلية الطب، جامعة عين شمس، دفعة ٢٠٠٩' },
  { k: 'الماجستير', v: 'طب المخ والأعصاب والطب النفسي، ٢٠١٣' },
  { k: 'الإقامة', v: 'قسم الأعصاب والطب النفسي، مستشفيات جامعة عين شمس، ٢٠١١–٢٠١٣' },
  { k: 'العمل', v: 'مستشفى العباسية، من ٢٠١٥' },
];

const STEPS = [
  {
    n: '١',
    en: ['Meet your real self', 'would you take the magic pill?!'],
    ar: 'في الخطوة دي انت بتحددي دوافعك اللي مخلياكي عايزة تبقي أحسن، وبتتعرفي على الحاجات اللي ممكن تمنعك تعملي ده وازاي تتعاملي معاها..',
  },
  {
    n: '٢',
    en: ['Break the loop'],
    ar: 'بعلمك تقنيات تتعاملي بيها في حالة الكسل والميل للتأجيل اللي بيبقوا عند البني آدم المكتئب.. ازاي تشجعي نفسك وتفضلي متحمسة حتى وانت في أسوأ حالاتك..',
  },
  {
    n: '٣',
    en: ['Change How You Think', 'To Change How You Feel'],
    ar: 'ومجموعة تانية من التقنيات اللي بتستهدف جوانب مختلفة من الاكتئاب، زي ضعف الثقة بالنفس، الإحساس بالذنب المفرط، الغضب.. حوالي عشرين تقنية هتتعلميهم عشان تستخدميهم دلوقتي.',
  },
  {
    n: '٤',
    en: ['Communicate'],
    ar: 'في الخطوة دي بنتعلم سوا الخمس أسرار للتواصل الفعال.. اللي عن طريقهم تقدري توصّلي علاقاتك للتفاهم والتناغم.',
  },
  {
    n: '٥',
    en: ['Write Your Own', 'Prescription'],
    ar: 'بساعدك ازاي تكتبي وصفتك انت الخاصة لعلاج الاكتئاب.. اللي هتبقى متفصلة ليكي انت بالذات.. وبعلمك طريقة تقدري تواجهي بيها هجمات اضطراب المزاج المتكررة.',
  },
];

const PANIC = [
  'مخك دايما معيشك في اللي كان واللي ماكانش واللي ممكن أو مش ممكن يكون.',
  'بتقلقي من كل حاجة وعلى كل حاجة.',
  'مش عارفة تعيشي اللحظة.',
  'الناس بتقوللك إنت ليه بتفكري كتير كدة وللا ما تكبري دماغك شوية',
  'عندك دايما سيناريوهات شغالة زي شريط السينما قدامك نفسك تفصل بقى!',
  'رغم إنك بتفكري في كل الاحتمالات وبتحسبي كل خطوة هتتعمل ومش هتتعمل.. بس برضو مش بتتجرئي تنفذي اللي نفسك فيه عشان خايفة الدنيا تبوظ من حتة إنت مش عاملة حسابها.',
  'بطلتي تعملي الحاجات اللي نفسك تعمليها من كتر القلق والخوف.',
  'ما بقيتيش عارفة تستمتعي بحياتك من كتر ما انت مشغولة بالتفكير.',
  'حتى وانت في أجازة أو بتعملي حاجة المفروض تبسطك مش عارفة تعيشي المود',
  'بتفقدي تركيزك بسرعة رغم إنك بتفكري كتير',
  'متأهبة دايما.. وحاسة إن فيه مصيبة جاية قريب.. والإحساس ده بقى طول الوقت',
  'حاسة على طول إنك على وشك الانهيار',
  'بتتعبي بسرعة وبتهنّجي',
  'ما بقيتيش تعرفي تنامي.. أو حتى لو نمتي بتحسي إن مخك ما فصلش',
  'وقت النوم اتحول عندك من وقت الراحة والهدوء لوقت حرب وصراع نفسي',
  'عندك على طول وجع وشد في رقبتك واكتافك رغم إنك مش بتعملي مجهود بدني يبرر ده!',
  'بيجيلك panic attacks أو نوبات من القلق أو الخوف الشديد نفسك تشوفيلها علاج',
  'أوقات كتير بتحسي بضيق نفس ووجع في صدرك وتبقي مدركة تماما لدقات قلبك.. ورحتي لدكاترة كتير وبيقولولك مفيش سبب عضوي يبرر ده',
  'بتخافي من الموت أو عندك إحساس متكرر إنك على وشك الموت ومش عارفة ازاي تخلصي من الإحساس المزعج ده!',
  'عندك أفكار بتزن في دماغك عاملة زي الوسواس ومش عارفة توقفيها.',
];

const LEARN = [
  'تتعاملي مع القلق',
  'التفكير الكتير',
  'نوبات الفزع',
  'تواجهي مخاوفك اللي مقيداكي',
  'تهدي وترتاحي وتعرفي تـ Let It Go',
];

const POSTS = [
  'ازاي ممكن نفرح حتى لو عندنا اكتئاب؟!!',
  'طريقة سهلة حدا لعلاج الرهاب الاجتماعي',
  'هل للاكتئاب جانب إيجابي؟!',
  'وبكدة.. كان الاكتئاب من أحسن الحاجات اللي حصلت لي في حياتي!!',
  'ازاي تاخد أول خطوة في طريق راحة البال',
  'ازاي تنفدي بجلدك من علاقة مسيئة',
  'غضبان وللا قلقان؟!! .. قلقان وللا غضبان؟! أيوة .. طب اخلص ازاي منهم هم الاتنين؟! طب شوفوا الفيديو ده',
  '٤ حاجات هيساعدوكي تحلي مشكلة التعب والإرهاق عشان تتخلصي من الغضب والعصبية اللي ناتجة عنها',
  'عايزة تخفي من الاكتئاب أو القلق أو حتى الغضب .. شوفي الفيديو ده',
  'علاج سحري للنرفزة والعصبية #الغضب',
];

const HERO = [
  'اسمي هدى سراج الدين،',
  'أنا هنا عشان أساعدك تتخلصي',
  'من الاكتئاب والقلق والمشاكل الاجتماعية..',
  'هدفي إنك تعيشي حياة أفضل',
  'وتشوفي الدنيا بالألوان',
];

function Plate() {
  const nodes = [120, 320, 500, 680, 880];
  const ys = [300, 270, 302, 266, 290];
  return (
    <svg className="p-plate" viewBox="0 0 1000 400" preserveAspectRatio="xMidYMid meet"
      role="img" aria-label="رسم تخطيطي لخطوات برنامج Back To Life الخمس على مسار واحد">
      <g fill="none" strokeLinecap="round" strokeLinejoin="round">
        <path className="p-curve" d="M120,300 Q220,262 320,270 Q410,278 500,302 Q590,326 680,266 Q790,206 880,290" />
        <g className="p-lead">
          {nodes.map((x, i) => (
            <line key={x} x1={x} y1={176} x2={x} y2={ys[i] - 12} />
          ))}
        </g>
        <line className="p-base" x1="0" y1="356" x2="1000" y2="356" />
      </g>
      <g className="p-node">
        {nodes.map((x, i) => (
          <g key={x}>
            <circle cx={x} cy={ys[i]} r="7" />
            <circle cx={x} cy={ys[i]} r="2" className="p-dot" />
          </g>
        ))}
      </g>
      <g className="p-lab">
        {STEPS.map((s, i) => (
          <g key={s.n}>
            <text className="p-num" x={nodes[i]} y="44" textAnchor="middle">{s.n}</text>
            {s.en.map((line, j) => (
              <text key={line} className="p-en" x={nodes[i]} y={76 + j * 17}
                textAnchor={i === 0 ? 'start' : i === STEPS.length - 1 ? 'end' : 'middle'}
                direction="ltr" textRendering="geometricPrecision">{line}</text>
            ))}
          </g>
        ))}
      </g>
      <text className="p-cap" x="0" y="384" textAnchor="start" direction="ltr">Back To Life · خمس خطوات</text>
      <text className="p-cap" x="1000" y="384" textAnchor="end" direction="ltr">5 STEPS</text>
    </svg>
  );
}

export function App() {
  useEffect(() => {
    const targets = Array.from(document.querySelectorAll('.h-lede .ln, .p-plate-wrap, .h-band'));
    document.body.classList.add('ready');
    if (!('IntersectionObserver' in window)) {
      targets.forEach((t) => t.classList.add('in'));
      return;
    }
    const io = new IntersectionObserver((entries) => {
      entries.forEach((e) => {
        if (e.isIntersecting) {
          e.target.classList.add('in');
          io.unobserve(e.target);
        }
      });
    }, { rootMargin: '0px 0px -6% 0px', threshold: 0.05 });
    targets.forEach((t) => io.observe(t));
    return () => io.disconnect();
  }, []);

  return (
    <div className="h" dir="rtl">
      <a className="h-skip" href="#program">تخطَّ إلى البرنامج</a>

      <header className="h-mast">
        <div className="h-mast-in">
          <span className="h-spec">طب نفسي</span>
          <h1 className="h-name">د. هدى سراج الدين</h1>
          <nav className="h-nav" aria-label="أقسام الصفحة">
            <a href="#about">عني</a>
            <a href="#program">Back To Life</a>
            <a href="#panic">The Panic Attacker</a>
            <a href="#posts">المقالات</a>
            <a href="#contact">التواصل</a>
          </nav>
        </div>
      </header>

      <section className="h-hero" id="about">
        <div className="h-hero-in">
          <span className="h-side">عني</span>
          <p className="h-lede">
            {HERO.map((line, i) => (
              <span className={'ln' + (i === HERO.length - 1 ? ' ln-accent' : '')} key={line}>
                <span>{line}</span>
              </span>
            ))}
          </p>
          <figure className="h-portrait">
            <img src={portrait} alt="د. هدى سراج الدين" />
            <figcaption>تصوير: باسمة فتحي</figcaption>
          </figure>
        </div>
      </section>

      <section className="h-facts">
        <ul>
          {FACTS.map((f) => (
            <li key={f.k}>
              <span className="h-facts-k">{f.k}</span>
              <span className="h-facts-v">{f.v}</span>
            </li>
          ))}
        </ul>
      </section>

      <section className="h-prog" id="program">
        <div className="h-prog-head">
          <span className="h-kick">البرنامج</span>
          <h2 className="h-prog-h">Back To Life</h2>
          <p className="h-prog-sub">إنسانة مش حالة</p>
          <p className="h-prog-line">
            خمس خطوات عشان تقضي على الاكتئاب وتعيشي حياتك بالألوان، مبنية على العلاج المعرفي السلوكي
            <span dir="ltr"> Cognitive Behavioral Therapy </span>
            ونموذج <span dir="ltr">T.E.A.M</span> اللي صممه د. ديفيد بيرنز.
          </p>
        </div>

        <div className="p-plate-wrap">
          <Plate />
        </div>

        <ol className="p-steps">
          {STEPS.map((s) => (
            <li key={s.n}>
              <span className="p-steps-n">{s.n}</span>
              <div className="p-steps-b">
                <h3 dir="ltr">{s.en.join(' ')}</h3>
                <p>{s.ar}</p>
              </div>
            </li>
          ))}
        </ol>
      </section>

      <figure className="h-band">
        <img src={leaves} alt="أوراق نبات على خلفية فاتحة" loading="lazy" />
        <figcaption>
          <span>صورة الغلاف: أوراق نبات، ملكية عامة (CC0)، ويكيميديا كومنز.</span>
          <span className="h-band-t">هدوء</span>
        </figcaption>
      </figure>

      <section className="h-panic" id="panic">
        <div className="h-panic-in">
          <span className="h-kick h-kick-l">البرنامج التاني</span>
          <h2 className="h-panic-h" dir="ltr">The Panic Attacker</h2>
          <p className="h-panic-tag" dir="ltr">Let go your fears and start breathing!</p>
          <p className="h-panic-note">
            الكورس ده للناس اللي حضرت <span dir="ltr">Back To Life</span> لأنه مبني عليه.
          </p>

          <div className="h-loop">
            <span>ما بعملش حاجة</span>
            <i aria-hidden="true">←</i>
            <span>بقلق زيادة</span>
            <i aria-hidden="true">←</i>
            <span>ما بعملش حاجات أكتر</span>
          </div>

          <p className="h-panic-intro">
            الكورس بيبدأ من العلامات اللي بتوصف الحالة، عشرين علامة كتبتها الدكتورة على صفحة البرنامج:
          </p>

          <ol className="h-panic-list">
            {PANIC.map((t) => (
              <li key={t}>{t}</li>
            ))}
          </ol>

          <div className="h-learn">
            <span className="h-learn-k">وفي الكورس هتتعلمي ازاي</span>
            <ul>
              {LEARN.map((l) => (
                <li key={l}>{l}</li>
              ))}
            </ul>
          </div>
        </div>
      </section>

      <section className="h-posts" id="posts">
        <div className="h-posts-in">
          <span className="h-kick">المدونة</span>
          <h2 className="h-posts-h">مقالات نشرتها على الموقع القديم</h2>
          <ol className="h-posts-list">
            {POSTS.map((t, i) => (
              <li key={t}>
                <span className="h-posts-n">{String(i + 1).padStart(2, '0')}</span>
                <span className="h-posts-t">{t}</span>
              </li>
            ))}
          </ol>
        </div>
      </section>

      <section className="h-contact" id="contact">
        <div className="h-contact-in">
          <span className="h-kick">التواصل</span>
          <h2 className="h-contact-h">الحجز والاستفسار</h2>
          <dl>
            <div>
              <dt>الهاتف</dt>
              <dd className="h-nums">
                <a href="tel:01220055803" dir="ltr">0122 005 5803</a>
                <a href="tel:01013297760" dir="ltr">0101 329 7760</a>
                <a href="tel:01066732137" dir="ltr">0106 673 2137</a>
              </dd>
            </div>
            <div>
              <dt>المواعيد</dt>
              <dd>الاتصال والواتساب من الأحد إلى الخميس، ٩ ص إلى ٥ م.</dd>
            </div>
            <div>
              <dt>واتساب</dt>
              <dd><a className="h-wa" href="https://wa.me/201220055803">احجزي على واتساب</a></dd>
            </div>
            <div>
              <dt>الرسائل</dt>
              <dd>الموقع القديم كان بيستقبل الرسايل من خلال نموذج على صفحة «اتصل بنا»، ومفيش بريد منشور.</dd>
            </div>
          </dl>
          <figure className="h-clinic">
            <img src={clinicPhoto} alt="د. هدى سراج الدين في العيادة" loading="lazy" />
            <figcaption>تصوير: باسمة فتحي</figcaption>
          </figure>
        </div>
      </section>

      <footer className="h-foot">
        <p>تصميم عرض غير رسمي. البيانات والصور من الموقع القديم للعيادة.</p>
      </footer>
    </div>
  );
}
