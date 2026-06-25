"use client";

import { useEffect, useState, Suspense } from "react";
import { useSearchParams, useRouter } from "next/navigation";
import Image from "next/image";
import { motion } from "framer-motion";
import { 
  CheckCircle2, 
  ShoppingBag, 
  PhoneCall, 
  Truck, 
  MapPin, 
  Ruler, 
  Gift, 
  Home, 
  ChevronRight, 
  Instagram, 
  Facebook, 
  Sparkles,
  Heart,
  MessageCircle
} from "lucide-react";
import { SOCIAL, TAGLINE } from "../data";

function ThankYouContent() {
  const searchParams = useSearchParams();
  const router = useRouter();

  // جلب معلومات الطلب من الرابط
  const name = searchParams.get("name") || "عميلتنا المميزة";
  const phone = searchParams.get("phone") || "";
  const gov = searchParams.get("gov") || "";
  const address = searchParams.get("address") || "";
  const height = searchParams.get("height") || "";
  const weight = searchParams.get("weight") || "";
  const quantity = parseInt(searchParams.get("quantity") || "1", 10);
  const color = searchParams.get("color") || "";
  const color2 = searchParams.get("color2") || "";
  const total = searchParams.get("total") || "18";

  const [orderNum, setOrderNum] = useState("");

  useEffect(() => {
    // توليد رقم طلب عشوائي احترافي يظهر مرة واحدة
    const randomNum = Math.floor(10000 + Math.random() * 90000);
    setOrderNum(`LQ-${randomNum}`);

    // تتبع فيسبوك بيكسل للتحويل (Purchase)
    if (typeof window !== "undefined" && window.fbq) {
      window.fbq("track", "Purchase", {
        value: parseFloat(total),
        currency: "JOD",
        content_name: quantity === 2 ? "عرض عبايتين" : "عباية واحدة",
        num_items: quantity,
      });
      console.log("Facebook Pixel Purchase Event Fired successfully!", { value: total });
    }
  }, [total, quantity]);

  // رقم الواتساب الرسمي الجديد للتاجر (تم التحويل للصيغة الدولية المناسبة للروابط بدون أصفار إضافية)
  const merchantWhatsApp = "962775548610";

  // تنسيق تفاصيل الطلب بشكل احترافي وجذاب لإرساله تلقائياً عبر الواتساب للتاجر والعميل
  const orderDetailsText = `🛍️ *طلب جديد من لقطة كوليكشن* 🛍️

👤 *معلومات العميل:*
• *الاسم:* ${name}
• *الهاتف:* ${phone}

📦 *تفاصيل المنتجات:*
• *المنتج:* عباية لقطة كوليكشن الفاخرة (تفصيل خاص)
• *الكمية:* ${quantity === 2 ? "قطعتين (عرض التوفير المميز)" : "قطعة واحدة"}
• *الألوان:* ${color}${color2 ? ` + ${color2}` : ""}

📐 *القياسات المستلمة للتفصيل:*
• *الطول:* ${height ? `${height} سم` : "لم يحدد بعد"}
• *الوزن:* ${weight ? `${weight} كغ` : "لم يحدد بعد"}

📍 *موقع التوصيل:*
• *المحافظة:* ${gov}
• *العنوان:* ${address || "لم يحدد بعد"}

🎁 *الهدايا:* شال وحزام فاخر مجاني
🚚 *الشحن:* مجاني بالكامل 🆓
💰 *المبلغ المطلوب عند الاستلام:* *${total} دينار أردني*

📌 *رقم الطلب:* ${orderNum || "LQ-..."}
----------------------------------
*يرجى تأكيد وتجهيز الطلب للبدء في التفصيل الفوري!*`;

  const whatsappUrl = `https://wa.me/${merchantWhatsApp}?text=${encodeURIComponent(orderDetailsText)}`;

  useEffect(() => {
    // التحويل التلقائي للواتساب بعد 3 ثوانٍ من الوصول لصفحة الشكر
    // نستخدم sessionStorage لمنع التحويل التلقائي في حال قام المستخدم بتحديث الصفحة
    if (typeof window !== "undefined") {
      const hasRedirected = sessionStorage.getItem("wa_redirected_" + orderNum);
      if (orderNum && !hasRedirected) {
        sessionStorage.setItem("wa_redirected_" + orderNum, "true");
        setTimeout(() => {
          window.location.href = whatsappUrl;
        }, 3000); // 3 seconds delay to let them see the success message
      }
    }
  }, [orderNum, whatsappUrl]);

  return (
    <div className="min-h-screen lux-bg pb-20 font-sans antialiased" dir="rtl">
      {/* هيدر مبسط */}
      <header className="sticky top-0 z-40 glass border-b border-gold/15 py-3">
        <div className="max-w-3xl mx-auto px-4 flex items-center justify-between">
          <div className="flex items-center gap-3">
            <div className="relative w-10 h-10 rounded-full overflow-hidden ring-2 ring-gold/40 shadow-soft">
              <Image src="/media/logo.jpeg" alt="لقطة كوليكشن" fill className="object-cover" referrerPolicy="no-referrer" />
            </div>
            <div>
              <p className="font-display text-base font-bold text-royal">لقطة كوليكشن</p>
              <p className="text-[10px] gold-text font-extrabold -mt-0.5 flex items-center gap-1">
                <Sparkles size={10} className="text-gold" /> {TAGLINE}
              </p>
            </div>
          </div>
          <button 
            onClick={() => router.push("/")}
            className="flex items-center gap-1 text-xs text-royal/80 hover:text-royal font-bold bg-cream px-3 py-1.5 rounded-full border border-gold/20 transition"
          >
            <ChevronRight size={14} /> العودة للرئيسية
          </button>
        </div>
      </header>

      <div className="max-w-2xl mx-auto px-4 mt-8">
        {/* بطاقة النجاح الفاخرة */}
        <motion.div 
          initial={{ opacity: 0, y: 15 }}
          animate={{ opacity: 1, y: 0 }}
          className="royal-gradient text-cream rounded-3xl p-6 sm:p-8 text-center shadow-soft relative overflow-hidden"
        >
          {/* زخارف ذهبية خفيفة بالخلفية */}
          <div className="absolute top-0 right-0 w-32 h-32 bg-gold/5 rounded-full blur-2xl pointer-events-none" />
          <div className="absolute bottom-0 left-0 w-32 h-32 bg-gold/5 rounded-full blur-2xl pointer-events-none" />

          <motion.div
            initial={{ scale: 0.8, opacity: 0 }}
            animate={{ scale: 1, opacity: 1 }}
            transition={{ delay: 0.2, type: "spring", stiffness: 120 }}
            className="inline-flex items-center justify-center w-16 h-16 rounded-full bg-cream/10 border-2 border-goldLight/50 mb-4 text-goldLight"
          >
            <CheckCircle2 size={36} className="text-goldLight" />
          </motion.div>

          <h1 className="font-display text-2xl sm:text-3xl font-bold tracking-tight text-cream">
            تهانينا، تم تسجيل طلبكِ بنجاح! ✨
          </h1>
          
          <p className="text-cream/90 text-sm sm:text-base mt-3 max-w-md mx-auto leading-relaxed">
            عزيزتي <span className="text-goldLight font-bold text-lg">{name}</span>، شكراً جزيلاً لثقتكِ بـ <span className="text-goldLight font-bold">لقطة كوليكشن</span>. نحن فخورون باختياركِ لنا لتفصيل إطلالتكِ القادمة.
          </p>

          <div className="mt-6 inline-flex flex-col sm:flex-row items-center gap-2 justify-center">
            <span className="bg-cream/10 border border-goldLight/20 text-goldLight text-xs px-4 py-1.5 rounded-full font-mono">
              رقم الطلب: {orderNum || "LQ-..."}
            </span>
            <span className="bg-emerald-500/10 border border-emerald-400/20 text-emerald-300 text-xs px-4 py-1.5 rounded-full font-bold">
              حالة الطلب: قيد المراجعة الفورية
            </span>
          </div>
        </motion.div>

        {/* أهم تنبيه للعميل لزيادة التحويل وضمان الرد على المكالمة */}
        <motion.div
          initial={{ opacity: 0, y: 15 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.1 }}
          className="mt-5 bg-amber-500/10 border border-amber-500/20 rounded-2xl p-4 flex gap-3 items-start"
        >
          <span className="bg-amber-500 text-white rounded-full p-1.5 mt-0.5 shrink-0">
            <PhoneCall size={16} />
          </span>
          <div className="leading-relaxed">
            <h4 className="text-amber-800 text-sm font-bold">تنبيه هام جداً بخصوص تأكيد المقاسات:</h4>
            <p className="text-amber-950 text-xs sm:text-sm mt-0.5">
              سنقوم بالاتصال بكِ هاتفياً خلال ساعات قليلة {phone ? `على رقم الهاتف: ${phone}` : ""} لتأكيد القياسات (الطول والوزن) للتأكد من تفصيل العباية على قياسكِ تماماً. <strong>يرجى إبقاء الهاتف قريباً والرد على مكالمتنا للبدء بالتفصيل فوراُ.</strong>
            </p>
          </div>
        </motion.div>

        {/* بطاقة تفاصيل الفاتورة والطلب */}
        <motion.div 
          initial={{ opacity: 0, y: 15 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.2 }}
          className="mt-6 bg-cream rounded-3xl p-5 sm:p-6 ring-1 ring-gold/20 shadow-soft"
        >
          <h3 className="font-display text-lg font-bold text-royal border-b border-gold/15 pb-3 flex items-center gap-2">
            <ShoppingBag size={18} className="text-gold" /> ملخص وتفاصيل الفاتورة
          </h3>

          <div className="mt-4 space-y-3 text-sm">
            <div className="flex items-center justify-between py-1.5 border-b border-gold/10">
              <span className="text-earth/80">المنتج:</span>
              <span className="text-royal font-bold">عباية لقطة كوليكشن الفاخرة (تفصيل خاص)</span>
            </div>

            <div className="flex items-center justify-between py-1.5 border-b border-gold/10">
              <span className="text-earth/80">الكمية:</span>
              <span className="text-royal font-bold">
                {quantity === 2 ? "قطعتين (عرض التوفير المميز)" : "قطعة واحدة"}
              </span>
            </div>

            <div className="flex items-center justify-between py-1.5 border-b border-gold/10">
              <span className="text-earth/80">الألوان المختارة:</span>
              <span className="text-royal font-bold">
                {color} {color2 ? ` و ${color2}` : ""}
              </span>
            </div>

            {/* تفاصيل المقاسات */}
            {(height || weight) && (
              <div className="bg-sand/40 rounded-xl p-3 my-2 border border-gold/10">
                <div className="text-xs text-gold/90 font-bold mb-1 flex items-center gap-1">
                  <Ruler size={13} /> القياسات المستلمة للتفصيل:
                </div>
                <div className="grid grid-cols-2 gap-2 text-xs">
                  <div>الطول: <strong className="text-royal font-mono">{height} سم</strong></div>
                  <div>الوزن: <strong className="text-royal font-mono">{weight} كغ</strong></div>
                </div>
              </div>
            )}

            {/* تفاصيل العنوان */}
            {(gov || address) && (
              <div className="flex items-start justify-between py-1.5 border-b border-gold/10">
                <span className="text-earth/80 shrink-0">موقع التوصيل:</span>
                <span className="text-royal font-bold text-left flex items-center gap-1 justify-end flex-wrap">
                  <MapPin size={13} className="text-gold shrink-0" />
                  {gov} {address ? ` - ${address}` : ""}
                </span>
              </div>
            )}

            <div className="flex items-center justify-between py-1.5 border-b border-gold/10">
              <span className="text-earth/80">هدية مجانية إضافية:</span>
              <span className="text-emerald-700 font-bold flex items-center gap-1">
                <Gift size={14} /> شال وحزام من نفس خامة العباية
              </span>
            </div>

            <div className="flex items-center justify-between py-1.5">
              <span className="text-earth/80">سعر التوصيل:</span>
              <span className="text-emerald-700 font-bold flex items-center gap-1">
                <Truck size={14} /> مجاني بالكامل
              </span>
            </div>

            <div className="pt-3 border-t-2 border-dashed border-gold/25 flex items-center justify-between">
              <span className="text-royal font-extrabold text-base">المبلغ المطلوب عند الاستلام:</span>
              <span className="font-display text-2xl sm:text-3xl font-bold gold-text">{total} دينار</span>
            </div>
          </div>
        </motion.div>

        {/* خارطة طريق إتمام طلبكِ - Steps Roadmap */}
        <motion.div
          initial={{ opacity: 0, y: 15 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.3 }}
          className="mt-6 bg-cream rounded-3xl p-5 sm:p-6 ring-1 ring-gold/20 shadow-soft"
        >
          <h3 className="font-display text-lg font-bold text-royal mb-4 flex items-center gap-2">
            <Heart size={18} className="text-gold" /> خطوات تجهيز العباية الخاصة بكِ
          </h3>

          <div className="relative border-r border-gold/35 pr-5 mr-3 space-y-6">
            <div className="relative">
              <span className="absolute -right-[27px] top-1 flex items-center justify-center w-5 h-5 rounded-full bg-royal text-goldLight text-[10px] font-bold">
                1
              </span>
              <h4 className="text-sm font-bold text-royal">المراجعة والقص الفوري</h4>
              <p className="text-xs text-earth mt-1">
                يقوم فريق الخياطين المتخصصين بمراجعة طولكِ ووزنكِ وتفصيل العباية يدوياً لضمان قصة مثالية تنساب معكِ بحركة مريحة.
              </p>
            </div>

            <div className="relative">
              <span className="absolute -right-[27px] top-1 flex items-center justify-center w-5 h-5 rounded-full bg-royal text-goldLight text-[10px] font-bold">
                2
              </span>
              <h4 className="text-sm font-bold text-royal">الاتصال الهاتفي وتأكيد العنوان</h4>
              <p className="text-xs text-earth mt-1">
                خلال ساعات، سيتصل بكِ فريق الدعم الفني لتأكيد رغبتكِ بالبدء في التجهيز وتأكيد موعد التوصيل الدقيق.
              </p>
            </div>

            <div className="relative">
              <span className="absolute -right-[27px] top-1 flex items-center justify-center w-5 h-5 rounded-full bg-royal/40 text-cream text-[10px] font-bold">
                3
              </span>
              <h4 className="text-sm font-bold text-royal">الشحن المجاني السريع</h4>
              <p className="text-xs text-earth mt-1">
                بعد الكي، التعقيم، والتحقق التام من الجودة الفخمة، يتم شحن العباية مجاناً لتصلكِ لباب البيت خلال 2-3 أيام عمل.
              </p>
            </div>

            <div className="relative">
              <span className="absolute -right-[27px] top-1 flex items-center justify-center w-5 h-5 rounded-full bg-royal/40 text-cream text-[10px] font-bold">
                4
              </span>
              <h4 className="text-sm font-bold text-royal">الدفع عند الاستلام والمعاينة</h4>
              <p className="text-xs text-earth mt-1">
                استلمي العباية الفخمة بالعلبة الأنيقة مع هديتكِ، تفقدي القماش وتأكدي من الجودة بنفسكِ، ثم ادفعي كاش للمندوب.
              </p>
            </div>
          </div>
        </motion.div>

        {/* أزرار الاتصال والمتابعة */}
        <motion.div 
          initial={{ opacity: 0, y: 15 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.4 }}
          className="mt-8 space-y-4"
        >
          {/* صندوق دعوة لتأكيد الطلب الفوري عبر واتساب للحد من إلغاء الطلبات */}
          <div className="bg-emerald-500/10 border border-emerald-500/25 rounded-2xl p-5 text-center shadow-soft relative overflow-hidden">
            <div className="absolute -top-10 -left-10 w-24 h-24 bg-emerald-500/10 rounded-full blur-xl pointer-events-none" />
            <span className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-emerald-500 text-white text-[10px] font-bold tracking-wider uppercase animate-pulse mb-3">
              <Sparkles size={10} /> خطوة اختيارية لتسريع الشحن
            </span>
            <h4 className="text-royal font-bold text-base">هل ترغبين في البدء الفوري بقص وتفصيل عبايتكِ؟</h4>
            <p className="text-earth text-xs mt-1.5 leading-relaxed max-w-md mx-auto">
              اضغطي على الزر الأخضر أدناه لإرسال تفاصيل طلبكِ تلقائياً لخدمة العملاء عبر الواتساب. سيتم وضع طلبكِ كـ <strong>&quot;أولوية قصوى&quot;</strong> لتجهيزه وشحنه أولاً!
            </p>

            <a 
              href={whatsappUrl}
              target="_blank"
              rel="noreferrer"
              className="mt-4 w-full inline-flex items-center justify-center gap-2 bg-emerald-600 hover:bg-emerald-700 text-white font-extrabold py-4 rounded-2xl shadow-soft hover:shadow-emerald-500/20 active:scale-[0.98] transition-all duration-200"
            >
              <MessageCircle size={22} className="animate-bounce" />
              تأكيد الطلب فوراً عبر الواتساب 💬
            </a>
          </div>

          {/* زر العودة للصفحة الرئيسية */}
          <button 
            onClick={() => router.push("/")}
            className="w-full bg-royal text-goldLight font-bold py-4 rounded-2xl border border-gold/30 hover:bg-royal/95 transition text-center"
          >
            تصفح المجموعة والعودة للرئيسية
          </button>

          {/* المتابعة على السوشيال ميديا */}
          <div className="pt-4 text-center">
            <p className="text-xs text-earth/80">تابعونا ليوصلكم كل جديد في لقطة كوليكشن</p>
            <div className="flex items-center justify-center gap-3 mt-2">
              <a href={SOCIAL.instagram} target="_blank" rel="noreferrer"
                 className="flex items-center gap-2 rounded-full px-4 py-2 text-xs font-bold text-cream bg-royal border border-gold/25 active:scale-95 transition">
                <Instagram size={14} className="text-goldLight" /> انستغرام
              </a>
              <a href={SOCIAL.facebook} target="_blank" rel="noreferrer"
                 className="flex items-center gap-2 rounded-full px-4 py-2 text-xs font-bold text-cream bg-royal border border-gold/25 active:scale-95 transition">
                <Facebook size={14} className="text-goldLight" /> فيسبوك
              </a>
            </div>
          </div>
        </motion.div>
      </div>
    </div>
  );
}

export default function ThankYouPage() {
  return (
    <Suspense fallback={
      <div className="min-h-screen lux-bg flex flex-col items-center justify-center" dir="rtl">
        <div className="text-center">
          <div className="w-12 h-12 border-4 border-gold border-t-transparent rounded-full animate-spin mx-auto mb-4" />
          <p className="text-royal font-bold text-sm">جاري تحميل الفاتورة وتأكيد الطلب...</p>
        </div>
      </div>
    }>
      <ThankYouContent />
    </Suspense>
  );
}
