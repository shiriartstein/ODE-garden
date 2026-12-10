const gardenHebrew = {
  "logistic": {
    "title": "גידול לוגיסטי",
    "steps": [
      {
        "topic": "אילו מהמשוואות לוגיסטיות?",
        "question": "יהיו ⁦k > 0⁩ ו־⁦c > 0⁩. המשוואה הלוגיסטית היא ⁦ẋ = kx(c − x)⁩, ובכתיב מלא ⁦ẋ(t) = kx(t)(c − x(t))⁩. אילו מהמשוואות הבאות הן מהצורה הזאת עבור קבועים חיוביים כלשהם? סמנו את כל התשובות המתאימות.",
        "hint": "פתחו סוגריים. מה הסימן של המקדם של ⁦x⁩ ומה הסימן של המקדם של ⁦x²⁩? האם המקדמים קבועים?",
        "discovery": "באפשרות א המשתנה הבלתי תלוי הוא ⁦x⁩ והפונקציה הנעלמת היא ⁦f⁩. באפשרות ב מתקבלים ⁦k = 5/8⁩ ו־⁦c = 8⁩, ובאפשרות ג מתקבלים ⁦k = 2⁩ ו־⁦c = 3⁩. באפשרות ד הסימנים הפוכים, באפשרות ה מופיעה חזקה שלישית ובאפשרות ו יש תלות מפורשת בזמן.",
        "choices": [
          "⁦df/dx = 3f(x)(2 − f(x))⁩",
          "⁦ẋ = 5x(1 − x/8)⁩",
          "⁦ẋ = 6x − 2x²⁩",
          "⁦ẋ = x² − 3x⁩",
          "⁦ẋ = 4x(1 − x²)⁩",
          "⁦ẋ = t x(2 − x)⁩"
        ]
      },
      {
        "topic": "מהו סדר המשוואה?",
        "question": "מהו הסדר של המשוואה ⁦ẋ = kx(c − x)⁩?",
        "hint": "הבחינו בין החזקה של ⁦x⁩ לבין מספר הפעמים שגוזרים את הפונקציה.",
        "discovery": "סדר המשוואה הוא הסדר הגבוה ביותר של נגזרת המופיעה בה. כאן מופיעה רק הנגזרת הראשונה. האיבר ⁦x²⁩ אינו משפיע על הסדר.",
        "choices": [
          "אפס",
          "ראשון",
          "שני"
        ]
      },
      {
        "topic": "שינוי הסימון",
        "question": "כתבו את אותה משוואה כאשר המשתנה הבלתי תלוי הוא ⁦x⁩ והפונקציה שמחפשים היא ⁦f⁩. השאירו את הפרמטרים ⁦k⁩ ו־⁦c⁩.",
        "hint": "החליפו את הפונקציה הנעלמת בכל מקום שבו היא מופיעה, גם בתוך הסוגריים.",
        "discovery": "נקבל ⁦df/dx = k f(x)(c − f(x))⁩. גם הכתיב המקוצר ⁦f′ = kf(c − f)⁩ נכון לגמרי. כאן ⁦f′⁩ היא הנגזרת של ⁦f⁩ לפי ⁦x⁩, והמשתנה ⁦x⁩ ממלא את התפקיד שמילא קודם ⁦t⁩.",
        "choices": null
      },
      {
        "topic": "מהו השדה?",
        "question": "למדנו שאפשר לכתוב מד״ר מסדר ראשון בצורה ⁦ẋ = F(t,x)⁩. מהי ⁦F⁩ במקרה שלנו?",
        "hint": "חשבו על ⁦t⁩ ועל ⁦x⁩ כעל שני משתנים בלתי תלויים.",
        "discovery": "כאן ⁦F(t,x) = kx(c − x)⁩. אין תלות מפורשת בזמן, ולכן המשוואה אוטונומית. נכתוב גם ⁦F(x)⁩. האפשרות האחרונה היא הנגזרת של ⁦F⁩ לפי ⁦x⁩.",
        "choices": [
          "⁦kx(t)(c − t)⁩",
          "⁦kx(c − x)⁩",
          "⁦kc − 2kx⁩"
        ]
      },
      {
        "topic": "השיפוע ברגע ההתחלתי",
        "question": "נתון ⁦x(0) = c/2⁩. מהו ⁦ẋ(0)⁩?",
        "hint": "הציבו ⁦c/2⁩ בשני הגורמים התלויים ב־⁦x⁩.",
        "discovery": "שני הגורמים שווים ל־⁦c/2⁩, ולכן ⁦ẋ(0) = kc²/4 > 0⁩.",
        "choices": [
          "⁦kc/2⁩",
          "⁦kc²/2⁩",
          "⁦kc²/4⁩"
        ]
      },
      {
        "topic": "מה אפשר להסיק מהשיפוע?",
        "question": "בהסתמך רק על ⁦x(0) = c/2⁩ ועל ⁦ẋ(0) = kc²/4⁩, מה תוכלו לומר על ⁦x(0.001)⁩ ועל ⁦x(1)⁩? האם ייתכן שהגרף יעלה מעל ⁦c⁩ ואחר כך ירד בחזרה? כתבו מה אתם משערים ומה אתם כבר יכולים להוכיח.",
        "hint": "האם לשתי פונקציות גזירות שיש להן אותו משיק באפס חייב להיות אותו ערך באחד משני הזמנים האלה?",
        "discovery": "מהנגזרת ברגע ההתחלתי נקבל ⁦x(h) = c/2 + (kc²/4)h + o(h)⁩, ולכן ⁦x(h) > c/2⁩ לכל ⁦h > 0⁩ קטן מספיק. אבל כמה קטן הוא ״קטן מספיק״? מהשיפוע ההתחלתי לבדו אי אפשר להסיק אם זה נכון עבור ⁦t = 0.001⁩ או עבור ⁦t = 1⁩.\n\nהאם הפתרון יכול לעלות מעל ⁦c⁩ ואז לרדת בחזרה? זה לא ייתכן. האם אתם כבר רואים מדוע מתוך המשוואה עצמה? חשבו על הסימן של ⁦ẋ⁩ כאשר ⁦x > c⁩. בכיתה נדון בשאלה הזאת בהקשר הרבה יותר כללי.",
        "choices": null
      },
      {
        "topic": "מעל לכושר הנשיאה ומתחתיו",
        "question": "נניח ש־⁦x ≥ 0⁩ הוא גודל אוכלוסייה שפרטיה מתחרים על משאבים. המספר ⁦c⁩ נקרא כושר הנשיאה של המערכת. מהי מגמת השינוי ברגע שבו ⁦0 < x < c⁩, ומהי ברגע שבו ⁦x > c⁩?",
        "hint": "כאשר ⁦x⁩ חיובי, הסימן של ⁦ẋ⁩ הוא הסימן של ⁦c − x⁩.",
        "discovery": "אם ⁦0 < x < c⁩ הנגזרת חיובית, ואם ⁦x > c⁩ היא שלילית. כאשר ⁦x = 0⁩ האוכלוסייה נשארת בגודל אפס. בשלב זה בדקנו את קצב השינוי בכל מצב נתון.",
        "choices": [
          "ירידה מתחת לכושר הנשיאה ועלייה מעליו",
          "עלייה בשני המקרים",
          "עלייה מתחת לכושר הנשיאה וירידה מעליו"
        ]
      },
      {
        "topic": "נקודות שיווי משקל",
        "question": "עבור אילו ערכים של ⁦x⁩ מתקיים ⁦ẋ = 0⁩?",
        "hint": "איזה משני הגורמים יכול להתאפס?",
        "discovery": "מצב שבו השדה האוטונומי מתאפס נקרא נקודת שיווי משקל. כאן נקודות שיווי המשקל הן ⁦0⁩ ו־⁦c⁩.",
        "choices": [
          "⁦0⁩ ו־⁦c⁩",
          "רק ⁦c⁩",
          "⁦0⁩ ו־⁦c/2⁩"
        ]
      },
      {
        "topic": "סימון נקודות שיווי המשקל",
        "question": "סמנו על הציר את שתי נקודות שיווי המשקל. המרחק בין שני סימונים סמוכים הוא ⁦c/2⁩. לחיצה חוזרת מסירה את הנקודה.",
        "hint": "התחילו ב־⁦−c/2⁩ והתקדמו בצעדים של ⁦c/2⁩.",
        "discovery": "בין שתי נקודות האפס יש מרחק של שני צעדים. הנקודות מחלקות את הישר לשלושה קטעים. כעת נקבע את כיוון התנועה בכל אחד מהם.",
        "choices": null
      },
      {
        "topic": "הוספת החצים",
        "question": "על הציר מופיעות שתי הנקודות שסימנתם. כעת נרשה גם ערכים שליליים של ⁦x⁩. לחצו על כל סימן שאלה כדי לקבוע את כיוון התנועה כשהזמן גדל. לחיצה נוספת הופכת את החץ.",
        "hint": "כאשר ⁦x < 0⁩, הגורם ⁦c − x⁩ חיובי ואילו ⁦x⁩ שלילי.",
        "discovery": "משמאל לימין סימני הנגזרת הם ⁦−, +, −⁩. החצים מתרחקים מ־⁦0⁩ ופונים לעבר ⁦c⁩. לערכים שליליים אין משמעות במודל האוכלוסייה.",
        "choices": null
      },
      {
        "topic": "האם כיוון החץ יכול להשתנות?",
        "question": "האם ייתכן שבשתי נקודות באותו קטע החצים פונים לכיוונים מנוגדים, אף שאין ביניהן נקודת שיווי משקל?",
        "hint": "איזה משפט עוסק בפונקציה רציפה שמקבלת ערכים שוני סימן?",
        "discovery": "לפי משפט ערך הביניים, אם ⁦F⁩ מקבלת ערכים שוני סימן היא מתאפסת ביניהם. אין צורך במונוטוניות. למשל, ב־⁦c/2⁩ הפונקציה ⁦F⁩ עוברת מעלייה לירידה בלי לשנות סימן.",
        "choices": [
          "כן, אם השיפוע של ⁦F⁩ משנה סימן.",
          "לא, כי ⁦F⁩ רציפה ולכן הייתה חייבת להתאפס ביניהן.",
          "לא, כי ⁦F⁩ מונוטונית ממש בכל אחד מהקטעים."
        ]
      },
      {
        "topic": "שני פתרונות מדויקים",
        "question": "כתבו שני פתרונות שונים המוגדרים לכל זמן ממשי, בלי לחשב אינטגרל.",
        "hint": "עבור אילו ישרים אופקיים הנגזרת מקיימת את המשוואה בכל נקודה?",
        "discovery": "הפתרונות הם ⁦x(t) ≡ 0⁩ ו־⁦x(t) ≡ c⁩. בשני המקרים שני אגפי המשוואה מתאפסים לכל ⁦t⁩.",
        "choices": null
      },
      {
        "topic": "פתרונות עולים",
        "question": "עבור אילו ערכי התחלה ⁦x₀ = x(0)⁩ הפתרון עולה ממש בכל תחום ההגדרה המקסימלי שלו? התייחסו לכל הערכים הממשיים.",
        "hint": "בקצות הקטע מתקבלים פתרונות קבועים.",
        "discovery": "בקטע ⁦(0,c)⁩ הנגזרת חיובית. מיחידות הפתרון נובע שפתרון שאינו קבוע אינו יכול להגיע לאף אחד מקצות הקטע.",
        "choices": [
          "⁦x₀ < c⁩",
          "⁦0 ≤ x₀ ≤ c⁩",
          "⁦0 < x₀ < c⁩"
        ]
      },
      {
        "topic": "פתרונות יורדים",
        "question": "עבור אילו ערכי התחלה הפתרון יורד ממש בכל תחום ההגדרה המקסימלי שלו? סמנו את כל האפשרויות המתאימות.",
        "hint": "התייחסו לכל ישר הפאזה, גם לחלק שאין לו משמעות במודל האוכלוסייה.",
        "discovery": "הפתרון יורד ממש אם ⁦x₀ < 0⁩ או ⁦x₀ > c⁩. במודל האוכלוסייה נשארת רק האפשרות ⁦x₀ > c⁩. תחום ההגדרה המקסימלי לא בהכרח כולל את כל הזמנים החיוביים.",
        "choices": [
          "⁦x₀ < 0⁩",
          "⁦x₀ = 0⁩",
          "⁦0 < x₀ < c⁩",
          "⁦x₀ = c⁩",
          "⁦x₀ > c⁩"
        ]
      },
      {
        "topic": "האם פתרון יכול לשנות כיוון?",
        "question": "הסבירו מדוע פתרון אינו יכול לעבור מעלייה לירידה או להפך. מדוע הוא אינו יכול להגיע לנקודת שיווי משקל בזמן סופי ואז להתרחק ממנה?",
        "hint": "הבחינו בין שינוי סימן של השדה לבין מפגש של פתרון עם פתרון קבוע. איזה משפט שולל מפגש כזה?",
        "discovery": "בנקודת מפנה כזאת היה מתקיים ⁦ẋ = 0⁩, כלומר הפתרון היה פוגש פתרון קבוע. מכיוון ש־⁦F⁩ גזירה ברציפות, יש יחידות מקומית הן קדימה והן אחורה בזמן. לכן שני הפתרונות היו מתלכדים בכל תחום הגדרתם המשותף. פתרון שאינו קבוע אינו יכול להגיע לנקודת שיווי משקל בזמן סופי.",
        "choices": null
      },
      {
        "topic": "בסביבת נקודות שיווי המשקל",
        "question": "התחילו בערך חיובי קרוב לאפס. אחר כך נסו ערכים קרובים ל־⁦c⁩ משני צדדיו. איזה תיאור מתאים לשלושת הניסויים?",
        "hint": "בדקו את כיוון התנועה ואת השינוי במרחק מכל נקודת שיווי משקל.",
        "discovery": "נקודת שיווי המשקל ⁦0⁩ אינה יציבה. גם אם נתחיל בערך חיובי קטן כרצוננו, נצא לבסוף מסביבה קבועה קטנה של האפס. לעומתה, ⁦c⁩ יציבה אסימפטוטית. פתרונות שמתחילים קרוב אליה נשארים קרובים ומתכנסים אליה. בהמשך נוכיח את ההתכנסות.",
        "choices": [
          "שתי הנקודות מושכות אליהן פתרונות סמוכים.",
          "מערך חיובי קטן מתרחקים מאפס. משני צדי ⁦c⁩ מתקרבים ל־⁦c⁩.",
          "משני צדי ⁦c⁩ נעים ימינה."
        ]
      },
      {
        "topic": "נרמול המשוואה",
        "question": "נסמן ⁦u = x/c⁩. באיזה משתנה זמן חדש ⁦τ⁩ נקבל את המשוואה ⁦du/dτ = u(1 − u)⁩?",
        "hint": "חשבו תחילה את ⁦du/dt⁩ וחלקו ב־⁦dτ/dt⁩.",
        "discovery": "נציב ⁦x = cu⁩ ונקבל ⁦c du/dt = kc²u(1 − u)⁩. עבור ⁦τ = kct⁩ נקבל ⁦du/dτ = u(1 − u)⁩. מעתה נסמן שוב את ⁦u⁩ ואת ⁦τ⁩ באותיות ⁦x⁩ ו־⁦t⁩. נקודות שיווי המשקל כעת הן ⁦0⁩ ו־⁦1⁩.",
        "choices": [
          "⁦τ = kt/c⁩",
          "⁦τ = kct⁩",
          "⁦τ = t/(kc)⁩"
        ]
      },
      {
        "topic": "מה יקרה בהמשך?",
        "question": "נתבונן במשוואה המנורמלת ⁦ẋ = x(1 − x)⁩. נתחיל ב־⁦x(0) = 1.4⁩. מה לדעתכם יקרה?",
        "hint": "השוו לפתרון הקבוע ⁦x ≡ 1⁩.",
        "discovery": "זו אכן ההתנהגות הצפויה. עדיין צריך להצדיק את החסם התחתון, את קיום הפתרון לכל זמן חיובי ואת ערכו של הגבול.",
        "choices": [
          "הפתרון יחצה את ⁦1⁩ ואז יחזור לעלות.",
          "הפתרון ירד ל־⁦1⁩ ויישאר מעליו בכל זמן סופי.",
          "הפתרון יגיע ל־⁦1⁩ בזמן סופי ויישאר שם."
        ]
      },
      {
        "topic": "מה צריך להוכיח?",
        "question": "אילו טענות מקדמות את הוכחת התחזית? סמנו את כל השלבים הנכונים.",
        "hint": "חסם מלרע אינו בהכרח החסם התחתון המדויק. הבחינו גם בין חסימות הפתרון לבין קיומו לכל זמן חיובי.",
        "discovery": "מהיחידות ומסימן השדה נקבל ⁦1 < x(t) ≤ 1.4⁩. משפט ההמשכה שולל קצה ימני סופי לתחום ההגדרה. ממונוטוניות ומחסימות נובע שקיים גבול ⁦L ≥ 1⁩. נותר לשלול את האפשרות ⁦L > 1⁩.",
        "choices": [
          "היחידות מונעת מהפתרון לחצות את ⁦x = 1⁩ או אפילו לגעת בו.",
          "די בכך שהנגזרת ההתחלתית שלילית כדי להבטיח ירידה בכל זמן חיובי.",
          "כל עוד ⁦x > 1⁩ השדה שלילי, ולכן הפתרון יורד.",
          "כיוון שהפתרון נשאר בקטע ⁦[1, 1.4]⁩, אפשר להמשיך אותו לכל ⁦t ≥ 0⁩.",
          "כל פונקציה יורדת שחסומה מלרע על ידי ⁦1⁩ מתכנסת ל־⁦1⁩.",
          "ממונוטוניות ומהחסם מלרע נובע שקיים גבול ⁦L ≥ 1⁩."
        ]
      },
      {
        "topic": "האם הגבול יכול להיות גדול יותר?",
        "question": "נניח ש־⁦L > 1⁩. מהו הטיעון החסר?",
        "hint": "השתמשו במשוואה כדי למצוא את גבול הנגזרת. מה יקרה אם השיפוע יישאר שלילי ומרוחק מאפס?",
        "discovery": "אם ⁦ẋ ≤ −δ⁩ לכל ⁦t ≥ T⁩, אז ⁦x(t) ≤ x(T) − δ(t − T)⁩, בסתירה לכך ש־⁦x(t) > 1⁩. לכן ⁦L = 1⁩. מעצם ההתכנסות לא נובע שהנגזרת שואפת לאפס. למשל, ⁦sin(t²)/t⁩ שואפת לאפס כאשר ⁦t → ∞⁩, אבל הנגזרת שלה מתנודדת.",
        "choices": [
          "הנגזרת של כל פונקציה גזירה שמתכנסת שואפת לאפס.",
          "מרציפות השדה, ⁦ẋ → L(1 − L) < 0⁩. לכן עבור ⁦δ > 0⁩ כלשהו מתקיים לבסוף ⁦ẋ ≤ −δ⁩, בסתירה לחסם מלרע.",
          "פתרון יורד חייב לקבל את האינפימום שלו."
        ]
      },
      {
        "topic": "בחזרה להשערה שלכם",
        "question": "נחזור לפרמטרים המקוריים ⁦k,c > 0⁩ ולתנאי ההתחלה ⁦x(0) = c/2⁩. מה תוכלו כעת להוכיח על ⁦x(0.001)⁩, על ⁦x(1)⁩ ועל הגבול? הכלילו לכל ערך התחלתי חיובי.",
        "hint": "מתחת ל־⁦c⁩ היעזרו בחסם מלעיל ושללו גבול חיובי קטן מ־⁦c⁩.",
        "discovery": "אם ⁦0 < x₀ < c⁩, הפתרון עולה ונשאר מתחת ל־⁦c⁩ בזכות היחידות. החסימות מאפשרת המשכה לכל זמן חיובי. הגבול חיובי וחייב להיות אפס של ⁦F⁩, ולכן הוא ⁦c⁩. בפרט ⁦c/2 < x(0.001) < x(1) < c⁩. מעל ⁦c⁩ נשתמש בטיעון לפתרון היורד אחרי נרמול. עבור ⁦x₀ = c⁩ הפתרון קבוע. לכן מכל ערך התחלתי חיובי מתכנסים ל־⁦c⁩.",
        "choices": null
      },
      {
        "topic": "מתי הגידול מהיר ביותר?",
        "question": "במשוואה המנורמלת נתחיל ב־⁦x₀ = 0.1⁩. באיזה גובה שיפוע הגרף הוא הגדול ביותר?",
        "hint": "השלימו לריבוע את הביטוי ⁦x − x²⁩.",
        "discovery": "מתקיים ⁦ẋ = 1/4 − (x − 1/2)²⁩, ולכן השיפוע המרבי הוא ⁦1/4⁩. מכיוון ש־⁦ẍ = (1 − 2x)ẋ⁩, הגרף העולה עובר מקמירות לקעירות בגובה ⁦x = 1/2⁩.",
        "choices": [
          "⁦x = 1/2⁩",
          "⁦x = 1⁩",
          "⁦x = 0.1⁩"
        ]
      },
      {
        "topic": "שרטוט ביד חופשית",
        "question": "שרטטו את שני הפתרונות לזמנים חיוביים, החל בנקודות המסומנות בגבהים ⁦0.1⁩ ו־⁦1.4⁩. היעזרו בישרים המתאימים לפתרונות הקבועים. אחר כך השוו את השרטוט לגרפים המדויקים.",
        "hint": "הגרף התחתון עולה תחילה לאט, נעשה תלול יותר ואז מתמתן. הגרף העליון יורד וקמור.",
        "discovery": "לגרף התחתון יש נקודת פיתול בגובה ⁦x = 1/2⁩. הגרף העליון קמור לכל אורכו. אף אחד מהם אינו חותך את הישרים של הפתרונות הקבועים. שניהם מתקרבים אסימפטוטית ל־⁦1⁩.",
        "choices": null
      },
      {
        "topic": "האם הגרפים מכסים את המישור?",
        "question": "נתבונן בכל הגרפים של הפתרונות המקסימליים, לכל זמן התחלתי, ונרשה גם ערכים שליליים. כמה גרפים עוברים דרך נקודה נתונה ⁦(t₀,x₀)⁩?",
        "hint": "הבחינו בין קיום ויחידות מקומיים לבין קיום גלובלי.",
        "discovery": "מקיום מקומי נקבל גרף דרך כל נקודה, ומהיחידות נקבל המשכה מקסימלית יחידה. גרפים של פתרונות מקסימליים שונים אינם נחתכים. חשוב לאפשר כל זמן התחלתי כי תחום ההגדרה של חלק מהפתרונות אינו כולל את ⁦t = 0⁩.",
        "choices": [
          "אף גרף אם ⁦x₀ < 0⁩.",
          "בדיוק אחד, אך ייתכן שתחום הגדרתו חסום באחד הכיוונים.",
          "בדיוק אחד, והוא תמיד מוגדר לכל זמן ממשי."
        ]
      },
      {
        "topic": "הפרדת משתנים",
        "question": "אילו פתרונות יש לרשום בנפרד לפני שמחלקים ב־⁦x(1 − x)⁩?",
        "hint": "חלוקה עלולה להשמיט את הפתרונות שמאפסים את המכנה.",
        "discovery": "נשמור את שני הפתרונות הקבועים. כל פתרון אחר אינו מקבל את הערכים ⁦0⁩ ו־⁦1⁩ בכל תחום הגדרתו, ולכן מותר לחלק.",
        "choices": [
          "רק ⁦x ≡ 0⁩",
          "רק ⁦x ≡ 1⁩",
          "גם ⁦x ≡ 0⁩ וגם ⁦x ≡ 1⁩"
        ]
      },
      {
        "topic": "אינטגרציה בכל אחד מהקטעים",
        "question": "איזו פונקציה קדומה של ⁦1/[x(1 − x)]⁩ מתאימה לכל אחד משלושת הקטעים שנקבעים על ידי ⁦0⁩ ו־⁦1⁩?",
        "hint": "השתמשו בפירוק ⁦1/[x(1 − x)] = 1/x + 1/(1 − x)⁩.",
        "discovery": "לאחר הפרדת משתנים נקבל ⁦dx/[x(1 − x)] = dt⁩. אינטגרציה נותנת ⁦ln|x/(1 − x)| = t + C⁩. מחוץ לקטע ⁦(0,1)⁩ הערך המוחלט חיוני.",
        "choices": [
          "⁦ln∣x∣ + ln∣1 − x∣⁩",
          "⁦ln∣x∣ − ln∣1 − x∣⁩",
          "⁦ln(x/(1 − x))⁩ בכל שלושת הקטעים"
        ]
      },
      {
        "topic": "שימוש בתנאי ההתחלה",
        "question": "אם ⁦x(0) = a⁩, איזה ביטוי פותר את המשוואה המנורמלת בקטע המכיל את אפס?",
        "hint": "הציבו תחילה ⁦t = 0⁩ בכל אחד מהביטויים. המנה ⁦x/(1 − x)⁩ שומרת על סימנה.",
        "discovery": "עבור ⁦a ≠ 0,1⁩ נחסר מהשוויון הלוגריתמי את ערכו בזמן אפס. המנה שומרת על סימנה ולכן ⁦x/(1 − x) = [a/(1 − a)]eᵗ⁩. לאחר כפל נקבל ⁦x(1 − a + a eᵗ) = a eᵗ⁩, ומכאן ⁦x(t) = a eᵗ/(1 − a + a eᵗ)⁩. הנוסחה נותנת גם את שני הפתרונות הקבועים. עבור ⁦a = 1/2⁩ נקבל ⁦eᵗ/(1 + eᵗ)⁩. בחזרה למשתנים המקוריים מתקבל ⁦x(t) = c x₀/[x₀ + (c − x₀) exp(−kct)]⁩.",
        "choices": [
          "⁦a eᵗ/(1 − a + a eᵗ)⁩",
          "⁦eᵗ/(1 + eᵗ)⁩ לכל ⁦a⁩",
          "⁦a eᵗ/(1 + a eᵗ)⁩"
        ]
      },
      {
        "topic": "עד מתי הפתרון מוגדר?",
        "question": "במשוואה המנורמלת נתחיל ב־⁦a < 0⁩. מה קורה כשהזמן גדל?",
        "hint": "מצאו מתי המכנה ⁦1 − a + a eᵗ⁩ מתאפס לראשונה.",
        "discovery": "עבור ⁦a < 0⁩ תחום ההגדרה המקסימלי הוא ⁦(−∞, T)⁩, כאשר ⁦T = ln(1 − 1/a) > 0⁩. עבור ⁦a > 1⁩ אותה נוסחה נותנת ⁦T < 0⁩ והתחום הוא ⁦(T, ∞)⁩. עבור ⁦0 ≤ a ≤ 1⁩ הפתרונות מוגדרים על כל הישר הממשי.",
        "choices": [
          "הפתרון מתקרב לאפס מלמטה.",
          "הפתרון שואף ל־⁦−∞⁩ רק כאשר ⁦t → ∞⁩.",
          "הפתרון שואף ל־⁦−∞⁩ בזמן סופי ⁦T = ln(1 − 1/a)⁩."
        ]
      },
      {
        "topic": "תחרות על משאבים",
        "question": "קצב הגידול לנפש באוכלוסייה הוא ⁦r − bx⁩, כאשר ⁦r,b > 0⁩. מהם ⁦k⁩ ו־⁦c⁩ במשוואה ⁦ẋ = kx(c − x)⁩?",
        "hint": "כפלו את קצב הגידול לנפש בגודל האוכלוסייה.",
        "discovery": "מתקיים ⁦ẋ = x(r − bx) = bx(r/b − x)⁩. לכן כושר הנשיאה הוא ⁦r/b⁩ ו־⁦k = b⁩.",
        "choices": [
          "⁦k = r⁩ ו־⁦c = b⁩",
          "⁦k = b⁩ ו־⁦c = r/b⁩",
          "⁦k = b/r⁩ ו־⁦c = r⁩"
        ]
      },
      {
        "topic": "שמועה בעיר",
        "question": "בעיר של ⁦N⁩ תושבים, ⁦x⁩ כבר שמעו שמועה. במפגשים אקראיים השמועה עוברת ממי ששמעו אותה למי שעדיין לא שמעו. איזה קצב שינוי מתאים למודל רציף של התהליך?",
        "hint": "ספרו את הזוגות האפשריים שבהם רק אחד משני האנשים שמע את השמועה.",
        "discovery": "יש ⁦x⁩ אנשים ששמעו את השמועה ו־⁦N − x⁩ שטרם שמעו אותה. לכן מספר הזוגות המתאימים הוא ⁦x(N − x)⁩. הקבוע ⁦k⁩ משקלל את תדירות המפגשים ואת הסיכוי להעברת השמועה.",
        "choices": [
          "⁦kx(N − x)⁩",
          "⁦kx²⁩",
          "⁦k(N − x)⁩"
        ]
      },
      {
        "topic": "מתי השמועה מתפשטת הכי מהר?",
        "question": "בתחילה שמעו את השמועה פחות ממחצית התושבים אך לפחות תושב אחד. מתי יגדל מספר האנשים ששמעו אותה בקצב המרבי?",
        "hint": "מצאו את קודקוד הפרבולה המתארת את הקצב כפונקציה של ⁦x⁩.",
        "discovery": "הקצב המרבי הוא ⁦kN²/4⁩ והוא מתקבל כאשר ⁦x = N/2⁩. אילו יותר ממחצית התושבים כבר שמעו את השמועה בהתחלה, הקצב היה מרבי ברגע ההתחלתי.",
        "choices": [
          "כאשר ⁦x = N⁩",
          "כאשר ⁦x = N/2⁩",
          "ברגע ההתחלתי"
        ]
      },
      {
        "topic": "שתי אוכלוסיות שגדלות מעריכית",
        "question": "נניח ש־⁦A,B > 0⁩ מקיימות ⁦Ȧ = aA⁩ ו־⁦Ḃ = bB⁩, כאשר ⁦a > b > 0⁩. נסמן ⁦x = A/(A + B)⁩. מה נקבל עבור ⁦ẋ⁩ מכלל הנגזרת של מנה?",
        "hint": "לאחר הצמצום הוציאו גורם משותף ⁦AB⁩ במונה.",
        "discovery": "נקבל ⁦ẋ = [aA(A + B) − A(aA + bB)]/(A + B)² = (a − b)AB/(A + B)² = (a − b)x(1 − x)⁩. חלקה היחסי של האוכלוסייה הראשונה שואף ל־⁦1⁩.",
        "choices": [
          "⁦(a − b)x⁩",
          "⁦(a + b)x(1 − x)⁩",
          "⁦(a − b)x(1 − x)⁩"
        ]
      },
      {
        "topic": "חלקה של האוכלוסייה השנייה",
        "question": "נסמן ⁦y = B/(A + B)⁩. איזו משוואה מתארת את השינוי ב־⁦y⁩?",
        "hint": "השתמשו בזהות ⁦y = 1 − x⁩.",
        "discovery": "מכיוון ש־⁦ẏ = −ẋ⁩, נקבל ⁦ẏ = (b − a)y(1 − y)⁩. החלק היחסי שואף לאפס אף על פי ש־⁦B⁩ גדלה מעריכית. הסימן הפוך ביחס למשוואה הלוגיסטית שבה הנחנו ⁦k > 0⁩.",
        "choices": [
          "⁦ẏ = (b − a)y(1 − y)⁩",
          "⁦ẏ = (a − b)y(1 − y)⁩",
          "⁦ẏ = b y⁩"
        ]
      },
      {
        "topic": "מאין באה התחרות?",
        "question": "אף אוכלוסייה אינה מגבילה את גדילתה של האחרת. אם כך, מדוע קיבלנו משוואה שמתארת תחרות על משאבים? מה חסום ומה יכול לגדול בלי הגבלה?",
        "hint": "השוו בין ⁦A⁩ ו־⁦B⁩ לבין החלקים היחסיים שלהן. מה חייב להיות סכום החלקים?",
        "discovery": "שתי האוכלוסיות יכולות לגדול בלי הגבלה. סכום החלקים היחסיים הוא אחת, ולכן עלייה בחלקה של אוכלוסייה אחת גוררת ירידה שווה בחלקה של האחרת. הגורם הלוגיסטי נוצר מהחלוקה בגודל הכולל המשתנה. מצורת העקומה לבדה אי אפשר להסיק מהו המנגנון שיצר אותה.",
        "choices": null
      }
    ]
  },
  "decay": {
    "title": "דעיכה מעריכית",
    "steps": [
      {
        "topic": "נקודות שיווי משקל",
        "question": "באיזה ערך יכול הפתרון להישאר קבוע?",
        "hint": "השוו את אגף ימין לאפס.",
        "discovery": "נקודת שיווי המשקל היחידה היא ⁦0⁩. בכל נקודה אחרת הנגזרת שונה מאפס.",
        "choices": [
          "בכל ערך שלילי",
          "רק ב־⁦x = 1⁩",
          "רק ב־⁦x = 0⁩"
        ]
      },
      {
        "topic": "ישר הפאזה",
        "question": "קבעו את כיוון התנועה מכל צד של אפס. לחצו על החצים כדי לשנות את כיוונם.",
        "hint": "נסו להציב ⁦x = −1⁩ ו־⁦x = 1⁩. לאיזה כיוון מורה הסימן של ⁦−x⁩?",
        "discovery": "בחצי הישר השלילי הפתרונות עולים ובחצי הישר החיובי הם יורדים. שני החצים פונים לעבר אפס.",
        "choices": null
      },
      {
        "topic": "התנהגות לאורך זמן",
        "question": "אם ⁦x₀ = −2⁩, מתי יגיע הפתרון לאפס בפעם הראשונה?",
        "hint": "השוו לפתרון שמתחיל באפס. האם שני הפתרונות יכולים להיפגש?",
        "discovery": "הפתרון ⁦−2e⁻ᵗ⁩ שלילי בכל זמן סופי ושואף לאפס. נקודת שיווי המשקל יציבה אסימפטוטית במובן הגלובלי.",
        "choices": [
          "בזמן ⁦t = 2⁩",
          "הפתרון מתקרב לאפס אך לעולם אינו מגיע אליו.",
          "בזמן ⁦t = log 2⁩"
        ]
      },
      {
        "topic": "סולם הזמן",
        "question": "לפתרון לוקח זמן ⁦T⁩ לרדת מ־⁦8⁩ ל־⁦4⁩. כמה זמן יידרש לו לרדת מ־⁦4⁩ ל־⁦2⁩?",
        "hint": "בכל פרק זמן באורך ⁦T⁩ ערך הפתרון מוכפל ב־⁦e⁻ᵀ⁩.",
        "discovery": "בכל פרק זמן באורך ⁦ln 2⁩ הערך המוחלט של הפתרון קטן פי שניים. לכל תנאי התחלה מתקיים ⁦x(t + T) = e⁻ᵀx(t)⁩.",
        "choices": [
          "⁦T⁩",
          "⁦T/2⁩",
          "⁦2T⁩"
        ]
      }
    ]
  },
  "oscillator": {
    "title": "מתנד הרמוני",
    "steps": [
      {
        "topic": "נקודות שיווי משקל",
        "question": "באילו נקודות וקטור המהירות כולו מתאפס?",
        "hint": "שני הרכיבים של ⁦(y, −x)⁩ צריכים להתאפס בו־זמנית.",
        "discovery": "נקודת שיווי המשקל היחידה היא ⁦(0, 0)⁩. בכל נקודה אחרת על אחד הצירים יש רכיב מהירות שאינו אפס.",
        "choices": [
          "בכל נקודה על ציר ⁦x⁩",
          "רק בראשית הצירים",
          "בכל נקודה על הישר ⁦x = y⁩"
        ]
      },
      {
        "topic": "כיוון התנועה",
        "question": "מסלול מתחיל בנקודה ⁦(1, 0)⁩. לאיזה כיוון הוא נע ברגע ההתחלתי?",
        "hint": "הציבו ⁦x = 1⁩ ו־⁦y = 0⁩ בביטוי של ⁦(ẋ, ẏ)⁩.",
        "discovery": "המהירות ההתחלתית היא ⁦(0, −1)⁩. באופן כללי, הווקטור ⁦(y, −x)⁩ מתקבל מסיבוב של ⁦(x, y)⁩ ברבע סיבוב עם כיוון השעון.",
        "choices": [
          "ישר למעלה",
          "שמאלה",
          "ישר למטה"
        ]
      },
      {
        "topic": "דיוקן הפאזה",
        "question": "איזה גודל נשאר קבוע לאורך כל מסלול?",
        "hint": "גזרו כל ביטוי לאורך הפתרון בעזרת כלל השרשרת.",
        "discovery": "הנגזרת של ⁦x² + y²⁩ היא ⁦2xy − 2yx = 0⁩. כל מסלול שאינו נקודת שיווי המשקל הוא מעגל, והתנועה עליו היא עם כיוון השעון במהירות זוויתית ⁦1⁩.",
        "choices": [
          "⁦x² + y²⁩",
          "⁦x² − y²⁩",
          "⁦xy⁩"
        ]
      },
      {
        "topic": "יציבות",
        "question": "מה יקרה אם נתחיל קרוב מאוד לראשית הצירים?",
        "hint": "מה נובע משימור ריבוע הרדיוס לגבי המרחק מהראשית?",
        "discovery": "הראשית יציבה אך אינה יציבה אסימפטוטית. רדיוס קטן נשאר קטן לכל זמן, ושום רדיוס חיובי אינו שואף לאפס.",
        "choices": [
          "המסלול יתקרב לראשית בספירלה.",
          "המסלול יישאר קרוב לראשית במרחק קבוע ממנה.",
          "המסלול יצא בסופו של דבר מכל עיגול קטן סביב הראשית."
        ]
      }
    ]
  }
};
function languageGarden(data){
 const ui={
  "ODE Garden": "גן המשוואות",
  "Garden of": "גן",
  "Examples": "הדוגמאות",
  "My garden": "הגינה שלי",
  "← My garden": "→ הגינה שלי",
  "Field notes": "מחברת הגינה",
  "How it works": "איך זה עובד?",
  "Garden": "גינה",
  "Cards": "כרטיסים",
  "Garden view": "תצוגת הגינה",
  "Seed collection": "אוסף הזרעים",
  "Pick an equation to grow.": "בחרו משוואה שתרצו לגדל.",
  "Plant seed": "לשתילה",
  "Choose a spot": "בחרו מקום",
  "Garden planting area": "שטח השתילה",
  "Choose a seed, then select a planting spot.": "בחרו זרע ואחר כך מקום לשתילה.",
  "Choose a seed or explore a tree.": "בחרו זרע או לחצו על עץ כדי לחקור אותו.",
  "Select a tree to explore its equation.": "לחצו על עץ כדי לחקור את המשוואה שלו.",
  "Tree moved. Your progress is saved.": "העץ עבר למקומו החדש. ההתקדמות נשמרה.",
  "Choose a seed": "בחרו זרע",
  "Cancel": "ביטול",
  "Close": "סגירה",
  "Close tree": "סגירה",
  "Move a tree": "העברת עץ",
  "Move tree": "העברת העץ",
  "Start lesson": "לתחילת התרגול",
  "Continue lesson": "להמשך התרגול",
  "Open full lab": "למעבדה המלאה",
  "Explore equation": "חקירת המשוואה",
  "Phase portrait": "דיוקן הפאזה",
  "Equilibria": "נקודות שיווי משקל",
  "Meaning": "משמעות",
  "Here k = c = 1. Move x along the phase line. Compare the arrow with the sign of the velocity on the graph below.": "כאן ⁦k = c = 1⁩. הזיזו את ⁦x⁩ לאורך ישר הפאזה והשוו את כיוון החץ לסימן הנגזרת בגרף שמתחתיו.",
  "Move x along the phase line. The graph below shows how the velocity changes with position.": "הזיזו את ⁦x⁩ לאורך ישר הפאזה. הגרף שמתחתיו מתאר כיצד המהירות משתנה עם המיקום.",
  "Follow a clockwise orbit starting at (r, 0). The orange arrow shows the velocity vector at the moving point, scaled for display.": "עקבו אחר המסלול שיוצא מהנקודה ⁦(r, 0)⁩ ונע עם כיוון השעון. החץ הכתום מתאר את וקטור המהירות בנקודה הנעה, בקנה מידה מותאם.",
  "State x": "המצב ⁦x⁩",
  "Radius r": "רדיוס ⁦r⁩",
  "Time t": "זמן ⁦t⁩",
  "Time": "זמן",
  "Initial value": "ערך התחלתי",
  "x = 0 · Unstable": "⁦x = 0⁩ · לא יציבה",
  "A tiny positive population grows away from zero. Negative states decrease further, outside the population model.": "אוכלוסייה קטנה וחיובית גדלה ומתרחקת מאפס. ערכים שליליים הולכים וקטנים, אך אין להם משמעות במודל האוכלוסייה.",
  "x = c · Asymptotically stable": "⁦x = c⁩ · יציבה אסימפטוטית",
  "Every solution starting at x₀ > 0 tends to c as time increases. A nonconstant solution cannot reach c in finite time.": "כל פתרון שמתחיל ב־⁦x₀ > 0⁩ שואף ל־⁦c⁩ כשהזמן שואף לאינסוף. פתרון שאינו קבוע לא יגיע ל־⁦c⁩ בזמן סופי.",
  "x = 0 · Globally asymptotically stable": "⁦x = 0⁩ · יציבה אסימפטוטית במובן הגלובלי",
  "The velocity has the opposite sign to x. From either side, the state moves toward zero.": "סימן המהירות הפוך לסימן של ⁦x⁩. משני הצדדים נעים לעבר אפס.",
  "Why it never crosses": "למה הפתרון לא חוצה את האפס?",
  "The exact solution is x(t) = x₀ exp(−t). The exponential factor is positive for every finite time.": "הפתרון המדויק הוא ⁦x(t) = x₀ exp(−t)⁩. הגורם המעריכי חיובי בכל זמן סופי.",
  "(0, 0) · Stable center": "⁦(0, 0)⁩ · מרכז יציב",
  "Both velocity components vanish only at the origin. A small displacement stays small forever.": "שני רכיבי המהירות מתאפסים יחד רק בראשית. אם מתחילים במרחק קטן מהראשית, המרחק נשאר קטן לכל זמן.",
  "Why it does not attract": "מדוע הראשית אינה מושכת?",
  "The derivative of x² + y² is 2xy − 2yx = 0. Every nonzero orbit stays at a fixed distance from the origin.": "הנגזרת של ⁦x² + y²⁩ היא ⁦2xy − 2yx = 0⁩. כל מסלול שאינו הראשית נשאר במרחק קבוע ממנה.",
  "Limited resources": "משאבים מוגבלים",
  "For a population x, the per-capita growth rate k(c − x) falls as x grows. The carrying capacity c is the level at which births and losses balance.": "באוכלוסייה שגודלה ⁦x⁩, קצב הגידול לנפש ⁦k(c − x)⁩ קטן ככל ש־⁦x⁩ גדל. בכושר הנשיאה ⁦c⁩ יש איזון בין הילודה לתמותה.",
  "A spreading rumor": "התפשטות שמועה",
  "When x out of c people know a rumor, there are x(c − x) possible pairs with one informed and one uninformed person. The rate peaks at x = c/2.": "כאשר ⁦x⁩ מתוך ⁦c⁩ אנשים שמעו שמועה, יש ⁦x(c − x)⁩ זוגות שבהם רק אדם אחד שמע אותה. הקצב מרבי ב־⁦x = c/2⁩.",
  "Cooling toward room temperature": "התקררות לטמפרטורת החדר",
  "Let x be the difference between an object’s temperature and the room temperature. In suitable time units, Newton’s law of cooling gives ẋ = −x.": "נסמן ב־⁦x⁩ את ההפרש בין טמפרטורת הגוף לטמפרטורת החדר. ביחידות זמן מתאימות חוק הקירור של ניוטון נותן ⁦ẋ = −x⁩.",
  "A constant half-life": "זמן מחצית קבוע",
  "Every interval of length ln 2 halves the magnitude of the temperature difference. A cold object warms and a hot one cools.": "בכל פרק זמן באורך ⁦ln 2⁩ הערך המוחלט של הפרש הטמפרטורות קטן פי שניים. גוף קר מתחמם וגוף חם מתקרר.",
  "A mass on a spring": "מסה על קפיץ",
  "Let x be displacement from rest and y the velocity. With unit mass, unit spring constant and no friction, the restoring force is −x.": "נסמן ב־⁦x⁩ את ההעתק מנקודת שיווי המשקל וב־⁦y⁩ את המהירות. כאשר המסה וקבוע הקפיץ שווים לאחת ואין חיכוך, הכוח המחזיר הוא ⁦−x⁩.",
  "Reading the orbit": "מה רואים במסלול?",
  "At the left and right turning points, velocity is zero. At x = 0 the speed is largest. Every nonzero orbit takes time 2π to complete one revolution.": "בנקודות הקיצון מימין ומשמאל המהירות מתאפסת. ב־⁦x = 0⁩ גודל המהירות מרבי. בכל מסלול שאינו קבוע משך הקפה אחת הוא ⁦2π⁩.",
  "Ordinary differential equations": "משוואות דיפרנציאליות רגילות",
  "Plant an equation. Grow your understanding with each question, from equilibria to phase portraits.": "שתלו משוואה וחקרו אותה שאלה אחר שאלה, מנקודות שיווי משקל ועד לדיוקן הפאזה.",
  "Grow an equation": "איך מגדלים משוואה?",
  "Choose a seed, then select an empty spot. You can also start by choosing a spot. Each equation grows into one tree.": "בחרו זרע ואז מקום פנוי בגינה. אפשר גם לבחור קודם את המקום. מכל משוואה יצמח עץ אחד.",
  "Select a tree to explore its phase portrait, equilibria and meaning. Choose Move tree to change its location. Continue the lesson to grow the tree and collect field notes.": "לחצו על עץ כדי לחקור את דיוקן הפאזה, את נקודות שיווי המשקל ואת משמעות המשוואה. לשינוי המיקום בחרו ב״העברת העץ״. ככל שתתקדמו בתרגול, העץ יגדל ומחברת הגינה תתמלא.",
  "Garden and Cards share your progress in this browser. Practice mode is temporary.": "ההתקדמות נשמרת בדפדפן הזה ומשותפת לתצוגת הגינה ולתצוגת הכרטיסים. במצב תרגול חופשי ההתקדמות זמנית.",
  "Got it": "הבנתי",
  "Seed": "זרע",
  "Sprout": "נבט",
  "Leaves": "עלים",
  "Bud": "ניצן",
  "In bloom": "פריחה",
  "Continue growing": "המשך הגידול",
  "Explore portrait": "לחקירת דיוקן הפאזה",
  "Progress is available only until you reload this page.": "ההתקדמות תישמר רק עד לטעינה הבאה של העמוד.",
  "Each discovery is recorded here as your garden grows.": "כאן נאספות התגליות שלכם ככל שהגינה גדלה.",
  "Show hint": "רמז",
  "Check answer": "בדיקת התשובה",
  "Try again.": "נסו שוב.",
  "Correct!": "נכון!",
  "Your plant is in bloom!": "הצמח שלכם פורח!",
  "Next question": "לשאלה הבאה",
  "In bloom · Interactive lab": "פריחה · מעבדה אינטראקטיבית",
  "A circle in phase space": "מעגל במרחב הפאזה",
  "From motion to a curve": "מהתנועה לגרף הפתרון",
  "Start at (a, 0). Vary a and watch the orbit and its horizontal coordinate x(t).": "התחילו ב־⁦(a, 0)⁩. שנו את ⁦a⁩ ועקבו אחר המסלול ואחר הקואורדינטה האופקית ⁦x(t)⁩.",
  "Change the initial value. Compare the direction on the phase line with the slope of the solution.": "שנו את הערך ההתחלתי והשוו את כיוון התנועה על ישר הפאזה לשיפוע של גרף הפתרון.",
  "Compare x₀ = 1 and −1. Which feature of the equation explains the reflection symmetry?": "השוו בין ⁦x₀ = 1⁩ לבין ⁦x₀ = −1⁩. איזו תכונה של המשוואה מסבירה את סימטריית השיקוף?",
  "Compare a = 0.5 and a = 2. Does the time for one revolution depend on the radius?": "השוו בין ⁦a = 0.5⁩ לבין ⁦a = 2⁩. האם משך ההקפה תלוי ברדיוס?",
  "Practice again": "תרגול חוזר",
  "Replanting clears this equation’s discoveries.": "שתילה מחדש תמחק את התגליות של המשוואה הזאת.",
  "Clear and replant this seed": "איפוס ושתילה מחדש",
  "Reading the equation": "קריאת המשוואה",
  "Building a phase line": "בניית ישר הפאזה",
  "From arrows to solutions": "מהחצים לפתרונות",
  "Why the limit is 1": "מדוע הגבול הוא 1?",
  "Sketching the family": "שרטוט משפחת הפתרונות",
  "Solving exactly": "מציאת הפתרון המדויק",
  "Finding logistic growth": "זיהוי גידול לוגיסטי",
  "More practice": "תרגול נוסף",
  "Existence and uniqueness": "משפט הקיום והיחידות",
  "For a continuous field locally Lipschitz in x, each initial condition has a unique local solution, both forward and backward in time. Here ∂F/∂x = k(c − 2x) is continuous. Local solutions patch to a unique maximal solution.": "אם השדה רציף ומקיים תנאי ליפשיץ מקומי ב־⁦x⁩, לכל תנאי התחלה יש פתרון מקומי יחיד, הן קדימה והן אחורה בזמן. כאן ⁦∂F/∂x = k(c − 2x)⁩ רציפה. מהפתרונות המקומיים מתקבל פתרון מקסימלי יחיד.",
  "Continuation": "משפט ההמשכה",
  "For a smooth field on the whole plane, a solution confined to a compact state interval cannot have a finite forward endpoint. Indeed, its derivative stays bounded up to that time. The state therefore has a finite limit there, and local existence at the endpoint extends the solution.": "עבור שדה חלק במישור כולו, אם ערכי הפתרון נשארים בקטע קומפקטי, תחום ההגדרה המקסימלי שלו אינו יכול להסתיים בזמן סופי מימין. אילו היה קצה כזה, הנגזרת הייתה חסומה עד אליו. לכן לפתרון היה שם גבול סופי, ומקיום מקומי בנקודת הקצה היה אפשר להמשיך את הפתרון.",
  "Limits of autonomous solutions": "גבולות של פתרונות למשוואה אוטונומית",
  "If a solution exists for all future times, x(t) → L and F is continuous, then F(L) = 0. Otherwise the velocity eventually has one sign and magnitude bounded away from zero. Integration contradicts convergence.": "אם הפתרון קיים לכל זמן חיובי, ⁦x(t) → L⁩ והשדה ⁦F⁩ רציף, אז ⁦F(L) = 0⁩. אחרת, החל מזמן מסוים הנגזרת הייתה שומרת על סימן קבוע ונשארת מרוחקת מאפס. אינטגרציה הייתה נותנת סתירה להתכנסות.",
  "Normalized · k = c = 1": "לאחר נרמול · ⁦k = c = 1⁩",
  "Your response": "התשובה שלכם",
  "Review stages": "חזרה לשלבי התרגול",
  "Question tree": "עץ השאלות",
  "☷ Question tree": "☷ עץ השאלות",
  "Practice mode · Try any stage without saving progress.": "תרגול חופשי · אפשר לנסות כל שלב בלי לשמור את ההתקדמות.",
  "Revisit a discovery or continue from your current stage.": "אפשר לחזור לתגלית קודמת או להמשיך מהשלב שבו עצרתם.",
  "Explore the garden": "לחקירה במעבדה",
  "Phase line · x": "ישר הפאזה · ⁦x⁩",
  "Your earlier prediction": "ההשערה שכתבתם קודם",
  "Describe your sketch or draw directly above.": "תארו את השרטוט במילים או שרטטו ישירות על מערכת הצירים למעלה.",
  "Write your reasoning. You will compare it with a worked answer.": "כתבו את הנימוקים שלכם. אחר כך תוכלו להשוות אותם לפתרון מפורט.",
  "Your reasoning…": "כתבו כאן את הנימוקים שלכם…",
  "Compare answer": "השוואה לפתרון",
  "← Previous stage": "→ לשלב הקודם",
  "Return to current stage": "חזרה לשלב הנוכחי",
  "Compare your answer": "השוו את התשובה שלכם לפתרון",
  "I compared my work with this explanation.": "השוויתי את התשובה שלי להסבר.",
  "Record reflection": "שמירת התשובה",
  "Reflection recorded.": "התשובה נשמרה.",
  "Reviewed.": "סיימתם את החזרה.",
  "Next stage": "לשלב הבא",
  "Next chapter": "לפרק הבא",
  "Explore the curves": "לחקירת העקומות",
  "Separation of variables · full calculation": "הפרדת משתנים · החישוב המלא",
  "Write a = x(0). First keep x ≡ 0 and x ≡ 1. For a ≠ 0,1, uniqueness lets us divide on the entire interval of existence.": "נסמן ⁦a = x(0)⁩. תחילה נרשום בנפרד את הפתרונות ⁦x ≡ 0⁩ ו־⁦x ≡ 1⁩. כאשר ⁦a ≠ 0,1⁩, היחידות מאפשרת לחלק בכל תחום הקיום של הפתרון.",
  "The ratio cannot change sign on this interval. Exponentiating and restoring the sign gives": "המנה אינה יכולה לשנות סימן בקטע הזה. נפעיל את הפונקציה המעריכית על שני האגפים ונחזיר את הסימן המתאים. נקבל",
  "Take the connected interval containing zero where the denominator is nonzero. At a = 1/2 the familiar curve is x(t) = eᵗ/(1 + eᵗ).": "ניקח את הקטע המקסימלי המכיל את אפס שבו המכנה אינו מתאפס. עבור ⁦a = 1/2⁩ מתקבלת העקומה המוכרת ⁦x(t) = eᵗ/(1 + eᵗ)⁩.",
  "For the original variables use a = x₀/c, τ = kct and x = cu. Thus": "כדי לחזור למשתנים המקוריים נציב ⁦a = x₀/c⁩, ⁦τ = kct⁩ ו־⁦x = cu⁩. נקבל",
  "Experiment with the initial state": "ניסוי בתנאי התחלה שונים",
  "Move time to follow the orange point on both graphs. The vertical axis rescales with c.": "הזיזו את מחוון הזמן ועקבו אחר הנקודה הכתומה בשני התרשימים. קנה המידה בציר האנכי משתנה עם ⁦c⁩.",
  "Clear sketch": "מחיקת השרטוט",
  "Draw with a mouse or finger": "שרטטו בעזרת העכבר או האצבע",
  "Draw the two solution curves, or give a description below": "שרטטו את שני הפתרונות או תארו אותם במילים למטה",
  "Your sketch in orange · Exact solutions in green": "השרטוט שלכם בכתום · הפתרונות המדויקים בירוק",
  "Practice": "תרגול חופשי",
  "How does changing k affect the time to reach a given fraction of c? Start below that fraction, then double k.": "כיצד שינוי של ⁦k⁩ משפיע על הזמן הנדרש כדי להגיע לחלק נתון של ⁦c⁩? התחילו מתחת לערך הזה ואז הכפילו את ⁦k⁩ פי שניים.",
  "Replanting clears only the logistic discoveries and written answers in this browser.": "שתילה מחדש תמחק רק את התגליות והתשובות הכתובות של המשוואה הלוגיסטית בדפדפן הזה.",
  "Clear this logistic lesson and start again?": "למחוק את ההתקדמות במשוואה הלוגיסטית ולהתחיל מחדש?",
  "Lesson editor": "עריכת השיעורים",
  "Choose a lesson, edit the questions and save its file. The graphs use the fixed equation shown below.": "בחרו שיעור וערכו את הנוסח העברי. הגרפים מבוססים על המשוואה הקבועה המוצגת למטה. השינויים בעברית נשמרים בקובץ ⁦hebrew.js⁩. הוספת שאלות ושינוי מפתח התשובות מתבצעים בגרסה האנגלית.",
  "How to save and test an edit": "איך שומרים ובודקים את השינויים?",
  "Save the file in this garden folder, replacing the same filename. If your browser downloads a copy, move it here and remove any extra number from the filename. Reopen the practice page to test the saved lesson. Practice leaves student progress untouched.": "שמרו את ⁦hebrew.js⁩ בתיקיית הגינה במקום הקובץ הקודם. אם הדפדפן הוריד עותק, העבירו אותו לתיקייה והסירו מהשם מספר שנוסף. פתחו מחדש את דף התרגול כדי לבדוק את השינויים בלי להשפיע על התקדמות הסטודנטים.",
  "Lesson": "שיעור",
  "Lesson title": "שם השיעור",
  "Test saved lessons ↗": "בדיקת השיעורים שנשמרו ↗",
  "Correct choices": "התשובות הנכונות",
  "Correct answer": "התשובה הנכונה",
  "Explanation for field notes": "הסבר למחברת הגינה",
  "Question": "שאלה",
  "Topic": "נושא",
  "Hint": "רמז",
  "Hand sketch": "שרטוט ביד חופשית",
  "Place the equilibria": "סימון נקודות שיווי המשקל",
  "Arrows on the phase line": "חצים על ישר הפאזה",
  "Open response": "שאלה פתוחה",
  "Remove": "הסרה",
  "+ Add a question": "הוספת שאלה",
  "Unsaved changes": "שינויים שטרם נשמרו",
  "Start lesson →": "לתחילת התרגול ←"
};
 const editor=!!document.getElementById('form'),pref='odeGardenLanguage';
 let mode=new URL(location.href).searchParams.get('lang');
 if(!['he','en'].includes(mode))try{mode=localStorage.getItem(pref)}catch{}
 let he=mode==='he',cache=new WeakMap(),internal=false;
 const ltr=s=>'\u2066'+s+'\u2069',norm=s=>s.trim().replace(/\s+/g,' ');
 const map=new Map(Object.entries(ui)), names=Object.keys(lessons), topicMap=new Map();
 function pair(a,b){if(!a||!b)return;map.set(norm(a),b);if(a.includes('\n'))a.split('\n').forEach((v,i)=>{if(v.trim())map.set(norm(v),b.split('\n')[i]||v)})}
 for(const k of names){
   const l=lessons[k],d=data[k];if(!d)continue;pair(l.title,d.title);
   l.steps.forEach((q,i)=>{
     const h=d.steps[i];if(!h)return;
     for(const key of ['topic','question','discovery','hint'])pair(q[key],h[key]);
     topicMap.set(q.topic,h.topic);
     q.choices?.forEach((a,j)=>pair(a,h.choices?.[j]));
   })
 }
 const positions={'back left':'האחורית משמאל','back middle':'האחורית במרכז','back right':'האחורית מימין','front left':'הקדמית משמאל','front middle':'הקדמית במרכז','front right':'הקדמית מימין'};
 const trees={'Coral blossom':'פריחת אלמוגים','Golden wattle':'שיטה זהובה','Blue jacaranda':'סיגלון כחול'};
 const letters='אבגדהוזחט';
 const tr=s=>map.get(norm(s))||s;
 function dynamic(s,node){
   let m;
   if(node?.parentElement?.classList?.contains('letter')&&/^[A-F]$/.test(s))return letters[s.charCodeAt(0)-65];
   if(s==='→'&&node?.parentElement?.getAttribute('aria-hidden')==='true')return '←';
   if(node?.nodeType===3&&node?.parentElement?.closest('.axis,.proof,svg,.eq,output'))return s;
   if(map.has(s))return map.get(s);
   if((m=s.match(/^([✓ ]*)(\d+)\. (.+)$/)))return m[1]+m[2]+'. '+(topicMap.get(m[3])||tr(m[3]));
   if((m=s.match(/^(\d+) · (.+) (\d+\/\d+)$/)))return m[1]+' · '+tr(m[2])+'  '+ltr(m[3]);
   if((m=s.match(/^(Practice · )?(Review · )?(Stage|Question) (\d+) of (\d+)$/)))return (m[1]?'תרגול חופשי · ':'')+(m[2]?'חזרה · ':'')+(m[3]==='Stage'?'שלב ':'שאלה ')+m[4]+' מתוך '+m[5];
   if((m=s.match(/^(?:(.+?) · )?(\d+) of (\d+) (stages|discoveries|in bloom|planted)$/)))return (m[1]?(trees[m[1]]||tr(m[1]))+' · ':'')+({stages:'שלבים שהושלמו',discoveries:'תגליות',planted:'נשתלו', 'in bloom':'בפריחה'}[m[4]])+' · '+m[2]+' מתוך '+m[3];
   if((m=s.match(/^Seed (\d+)$/)))return 'זרע '+m[1];
   if((m=s.match(/^(Plant|Move) (.+) in an empty spot\.$/)))return (m[1]==='Move'?'העבירו את העץ':'שתלו את הזרע')+' ״'+tr(m[2])+'״ במקום פנוי.';
   if((m=s.match(/^(.+) planted!$/)))return 'שתלתם את ״'+tr(m[1])+'״!';
   if((m=s.match(/^(Choose a seed for |Move a tree to |Plant in the |Select a tree to move to the )(.+?)( spot\.)?$/)))return ({'Choose a seed for ':'בחירת זרע לערוגה ','Move a tree to ':'העברת עץ לערוגה ','Plant in the ':'שתילה בערוגה ','Select a tree to move to the ':'בחרו עץ להעברה לערוגה '})[m[1]]+(positions[m[2]]||m[2]);
   if((m=s.match(/^(Move|Plant) (.+) at (.+)$/)))return (m[1]==='Move'?'העברה של ':'שתילת ')+tr(m[2])+' בערוגה '+positions[m[3]];
   if((m=s.match(/^(Continue|Plant|Explore) (.+)$/)))return ({Continue:'המשך',Plant:'שתילה',Explore:'חקירה'})[m[1]]+' · '+tr(m[2]);
   if((m=s.match(/^(.+), (.+), (\d+ of \d+ stages)$/)))return tr(m[1])+', הערוגה '+positions[m[2]]+', '+dynamic(m[3]);
   if((m=s.match(/^(Left|Middle|Right) interval, (.+)$/)))return 'הקטע '+({Left:'השמאלי',Middle:'האמצעי',Right:'הימני'})[m[1]]+', '+ltr(m[2]);
   if((m=s.match(/^Mark (.+)$/)))return 'סימון '+ltr(m[1]);
   if((m=s.match(/^(ẋ = .+?) · (.+)$/)))return ltr(m[1])+' · '+(m[2].startsWith('Positive')?'הנגזרת חיובית. נעים ימינה.':m[2].startsWith('Negative')?'הנגזרת שלילית. נעים שמאלה.':'שיווי משקל. המצב נשאר קבוע.');
   if((m=s.match(/^(\(x, y\) ≈ \(.+?\))\. (.+)$/)))return ltr(m[1])+'. '+(m[2].startsWith('At rest')?'מנוחה בראשית הצירים.':'המרחק מהראשית נשאר '+ltr(m[2].replace('The distance from the origin stays ','').slice(0,-1))+'.');
   if((m=s.match(/^At (t = .+?), (x = .+?) and (.+)\.$/)))return 'בזמן '+ltr(m[1])+' מתקיים '+ltr(m[2])+' וגם '+ltr(m[3])+'.';
   if(s.endsWith('(rounded)'))return ltr(s.split('(rounded)')[0])+' (בקירוב)';
   if((m=s.match(/^Question (\d+)$/)))return 'שאלה '+m[1];
   if((m=s.match(/^Answer ([A-F])$/)))return 'תשובה '+letters[m[1].charCodeAt(0)-65];
   if(/^Phase line · correct directions/.test(s))return 'ישר הפאזה · הכיוונים הנכונים '+ltr(s.split(' ').pop());
   if(editor&&/^[A-F]$/.test(s))return letters[s.charCodeAt(0)-65];
   if(editor&&s.startsWith('Save '))return 'שמירת הנוסח העברי';
   if(editor&&s.startsWith('Unsaved changes in '))return 'שינויים שטרם נשמרו';
   return s
 }
 const css=document.createElement('style');
 css.textContent=`
 #langGarden{font-size:14px;line-height:1.3;white-space:nowrap;display:inline-flex;align-items:center;gap:6px;border:1px solid #b6c6b3;border-radius:24px;padding:9px 14px;align-self:center;background:#fffef8;color:#214a37;font-weight:600}
 #langGarden:hover{background:#e9eedf}#langGarden svg{height:17px;width:17px}
 html[lang=he] body{font-family:Arial,"Noto Sans Hebrew",sans-serif;line-height:1.6}
 html[lang=he] :is(h1,h2,h3,.brand,.seedChoice strong,.plotTag){font-family:"Noto Serif Hebrew","Times New Roman",serif;letter-spacing:0;line-height:1.17}
 html[lang=he] :is(.eyebrow,.num){letter-spacing:0;font-size:14px}
 html[lang=he] :is(.choice,.seedChoice,.lg .branch button){text-align:right}
 html[lang=he] :is(svg,.axis,.eq,.proof,.seedChoice i,input[type=range],output,.math,.pad,#answers:has(button[onclick^="flip"]),.num:has(+svg),.meadow #spots,.sim .tools){direction:ltr;unicode-bidi:isolate}
 html[lang=he] .lg .proof{border-left:none;border-right:3px solid #68895d;text-align:left;overflow-wrap:anywhere}
 html[lang=he] .orchHead h1,html[lang=he] .hero h1{font-weight:500}
 html[lang=he] .plotTag{direction:rtl}html[lang=he] .plotTag small{display:inline-block;direction:ltr;margin:0 6px 0 0}
 html[lang=he] .treeTop{padding:22px 20px 14px 36px}
 html[lang=he] .dismissTree{left:10px;right:auto}
 html[lang=he] .seedChoice i{text-align:right}html[lang=he] .gardenGuide button{padding-left:0;border-left:none;border-right:1px solid #b5c2aa;padding-right:10px}
 html[lang=he] .land{left:0;right:auto;transform:scaleX(-1)}
 html[lang=he] .cardSwitch{right:auto;left:5.5%}
 html[lang=he] .num{right:18px;left:auto}
 html[lang=he] .treeSheet .eq,html[lang=he] .info .eq,html[lang=he] .notes .eq,html[lang=he] #fields .eq{text-align:right}
 html[lang=he] .lg textarea{font:inherit}
 html[lang=he] :is(.lg .feedback,.lg .box,.treeBody,.choice,.note,.work p){line-height:1.65;overflow-wrap:anywhere}
 html[lang=he] .lg .math{font-family:Georgia,serif}
 html[lang=he] .lg .tools{font-size:14px}
 html[lang=he] .seedChoice strong{font-size:18px}
 html[lang=he] .seedChoice small{font-size:13px}
 html[lang=he] .brand{font-weight:bold}
 html[lang=he] .treeTabs button{font-size:14px}
 html[lang=he] .lg .plain,html[lang=he] .link{font-size:15px}
 html[lang=he] #fields textarea{font-size:17px;line-height:1.5}
 html[lang=he] #fields :is(.danger,select[disabled] ~ .danger),html[lang=he] #add{display:none}
 #form~#langGarden,body>main>#langGarden{float:inline-end}
 @media(max-width:900px){nav .links{gap:12px}#langGarden{font-size:13px;padding:7px 10px}}
 @media(max-width:760px){html[lang=he] .plant{padding:16px 18px 16px 118px;text-align:right}html[lang=he] .plant>svg{left:4px;right:auto}html[lang=he] .link{font-size:13px}#langGarden svg{display:none}html[lang=he] .seedChoice strong{font-size:15px}html[lang=he] .seedChoice small{font-size:11px}}
 @media(max-width:590px){header nav.wrap{width:94%;height:auto;min-height:64px;gap:5px;flex-wrap:wrap;padding:8px 0}nav .links{height:40px;gap:10px}#langGarden{font-size:12px;padding:6px 9px}nav .brand{font-size:18px}nav .brand svg{width:24px}html[lang=he] .treeTabs button{font-size:13px}html[lang=he] .plotTag small{display:none}}
 @media(max-width:450px){nav .brand{font-size:17px}nav .links{gap:7px}nav .link,html[lang=he] nav .link{font-size:12px}nav .help{padding:2px}nav .brand svg{display:none}#langGarden{padding:5px 7px}}
 `;
 document.head.append(css);
 const toggle=document.createElement('button');toggle.id='langGarden';toggle.type='button';toggle.dir='ltr';
 const g='<svg viewBox="0 0 24 24" aria-hidden="true" fill="none" stroke="currentColor" stroke-width="1.55"><circle cx="12" cy="12" r="10"/><ellipse cx="12" cy="12" rx="4.5" ry="10"/><path d="M2 12H22"/></svg>';
 if(editor)document.querySelector('main').prepend(toggle);else document.querySelector('nav .links').append(toggle);
 function applyOne(node,attr){
   const s=attr?node.getAttribute(attr):node.nodeValue;
   if(!s||!s.trim())return;
   let values=cache.get(node);if(!values)cache.set(node,values={});
   const old=values[attr],orig=old&&old.target===s?old.source:s;
   const value=norm(orig);
   let target=he?dynamic(value,node):value;
   target=target===value?orig:orig.match(/^\s*/)[0]+target+orig.match(/\s*$/)[0];
   values[attr]={source:orig,target};
   if(s!==target){if(attr)node.setAttribute(attr,target);else node.nodeValue=target}
 }
 function trans(node){
   if(node.nodeType===3){if(!node.parentElement?.closest('textarea,script,style,svg,#langGarden,.proof,.axis,.eq,output,#readingOriginal,[data-written]'))applyOne(node,'');return}
   if(node.nodeType!==1||node.matches('script,style,svg,#langGarden'))return;
   for(const attr of ['aria-label','title','placeholder'])if(node.hasAttribute(attr))applyOne(node,attr);
   if(node.matches('textarea')){node.dir='auto';return}
   if(node.matches('.feedback,.box')&&node.firstElementChild?.matches('b')){
     const b=node.firstElementChild,original=cache.get(b.firstChild)?.['']?.source||b.textContent;
     if(['Your response','Your earlier prediction'].includes(original)){
       trans(b);for(const c of node.childNodes)if(c!==b&&c.nodeType===1)c.setAttribute('data-written','');return
     }
   }
   for(const c of node.childNodes)trans(c)
 }
 const observer=new MutationObserver(records=>{
   if(internal||!he)return;
   observer.disconnect();
   for(const r of records){
     if(r.type==='attributes')applyOne(r.target,r.attributeName);
     else if(r.type==='characterData')trans(r.target);
     else for(const n of r.addedNodes)trans(n)
   }
   watch()
 });
 function watch(){if(he)observer.observe(document.body,{childList:true,subtree:true,characterData:true,attributes:true,attributeFilter:['aria-label','title','placeholder']})}
 const nativeConfirm=window.confirm.bind(window);
 window.confirm=s=>nativeConfirm(he?tr(s):s);
 let updateEditor=()=>{};
 if(editor){
   const englishDrafts={...drafts},englishSubmit=$('form').onsubmit;
   const local={},heDirty=new Set();
   for(const k of names){
     const d=copy(lessons[k]);if(data[k]){
       d.title=data[k].title;
       d.steps.forEach((q,i)=>{const v=data[k].steps[i];if(!v)return;
         for(const f of ['topic','question','hint','discovery'])q[f]=v[f];
         if(q.choices&&v.choices?.length===q.choices.length)q.choices=v.choices
       })
     }
     local[k]=d;
   }
   const originalChanged=changed,englishRender=render;
   changed=function(){if(!he)return originalChanged();heDirty.add(selector.value);statusBox.textContent='שינויים שטרם נשמרו'};
   render=function(){
     englishRender();
     if(!he)return;
     $('save').textContent='שמירת הנוסח העברי';
     statusBox.textContent=heDirty.has(selector.value)?'שינויים שטרם נשמרו':'';
     $('fields').querySelectorAll('select,input[type=checkbox]').forEach(e=>e.disabled=true);
     $('fields').querySelectorAll('textarea').forEach(e=>{e.dir='auto';e.rows=Math.max(2,e.rows+1)});
   };
   selector.onchange=render;
   updateEditor=function(){
     Object.assign(drafts,he?local:englishDrafts);
     document.querySelector('.tools a').href='index.html?practice=1&lang='+(he?'he':'en');
     render()
   };
   $('form').onsubmit=async function(e){
     if(!he)return englishSubmit.call(this,e);
     e.preventDefault();
     const values={};
     for(const [k,d] of Object.entries(local)){
       values[k]={title:d.title,steps:d.steps.map(({topic,question,choices,hint,discovery})=>({topic,question,choices,hint,discovery}))};
     }
     const content='const gardenHebrew = '+JSON.stringify(values,null,2)+';\n'+languageGarden.toString()+'\nwindow.addEventListener("DOMContentLoaded",()=>languageGarden(gardenHebrew));\n';
     const file='hebrew.js',blob=new Blob([content],{type:'text/javascript;charset=utf-8'});
     function download(){const a=document.createElement('a');a.href=URL.createObjectURL(blob);a.download=file;a.click();setTimeout(()=>URL.revokeObjectURL(a.href),30000);statusBox.textContent='החליפו את הקובץ hebrew.js שבתיקיית הגינה בעותק שהורדתם.'}
     try{
       if(location.protocol==='file:'&&window.showSaveFilePicker){
         const h=await window.showSaveFilePicker({suggestedName:file});
         if(h.name!==file){statusBox.textContent='יש לשמור בשם hebrew.js. לא נכתב קובץ.';return}
         const w=await h.createWritable();await w.write(blob);await w.close();statusBox.textContent='כל השיעורים בעברית נשמרו.'
       }else download()
     }catch(err){if(err.name==='AbortError')return;download()}
     heDirty.clear()
   };
   window.addEventListener('beforeunload',e=>{if(heDirty.size){e.preventDefault();e.returnValue=''}})
 }
 function apply(){
   internal=true;observer.disconnect();
   document.documentElement.lang=he?'he':'en';document.documentElement.dir=he?'rtl':'ltr';
   document.title=editor?(he?'גן המשוואות · עריכת שיעורים':'ODE Garden · Lesson editor'):(he?'גן הדוגמאות · משוואות דיפרנציאליות רגילות':'Garden of Examples · ODE Garden');
   toggle.innerHTML=g+(he?'English':'עברית');
   toggle.lang=he?'en':'he';
   updateEditor();trans(document.body);
   internal=false;watch()
 }
 toggle.onclick=()=>{
   he=!he;
   try{localStorage.setItem(pref,he?'he':'en')}catch{}
   try{const url=new URL(location.href);url.searchParams.set('lang',he?'he':'en');history.replaceState(null,'',url)}catch{}
   apply()
 };
 apply()
}
window.addEventListener("DOMContentLoaded",()=>languageGarden(gardenHebrew));
