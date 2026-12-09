// Extra copy for the redesign. CONFIRM with the client: banner offer, comparison wording, process steps.
import type { Lang } from "@/lib/content";

export const extra = {
  en: {
    banner: "Now booking 2027 weddings and corporate events in Dubai and Sharjah", // CONFIRM
    bannerCta: "Enquire →",
    compare: {
      kicker: "Two ways to plan", title: "Juggling vendors, or one in-house team",
      oldTitle: "Separate vendors", usTitle: "SK Events",
      old: ["Decor, photo and video booked one by one", "Different teams with different styles", "Editing handled by someone else", "You chase every detail yourself"],
      us: ["Planning, photo, video and screens under one team", "One creative direction from stage to final edit", "Colour grading and sound mixing in-house", "One contact for the whole event"],
      cta: "Plan it with one team",
    },
    process: {
      kicker: "How it works", title: "From first message to final edit", // CONFIRM steps
      steps: [
        { t: "Send an enquiry", d: "Tell us the date, venue and the style you have in mind." },
        { t: "We shape the story", d: "Stage, coverage and schedule planned around your event." },
        { t: "We deliver", d: "On-site coverage, then edited files in multiple formats." },
      ],
    },
    final: { title: "Your event deserves one team that sees it through.", sub: "Message us on WhatsApp or send an enquiry. We reply on WhatsApp.", cta: "Plan Your Event" },
    sticky: "Chat on WhatsApp",
  },
  ar: {
    banner: "نستقبل الآن حجوزات أعراس وفعاليات شركات 2027 في دبي والشارقة",
    bannerCta: "استفسروا ←",
    compare: {
      kicker: "طريقتان للتخطيط", title: "مزوّدون متفرقون أم فريق واحد متكامل",
      oldTitle: "مزوّدون منفصلون", usTitle: "SK Events",
      old: ["الديكور والتصوير والفيديو بحجوزات منفصلة", "فرق مختلفة بأساليب مختلفة", "المونتاج عند جهة أخرى", "تتابعون كل تفصيلة بأنفسكم"],
      us: ["التخطيط والتصوير والفيديو والشاشات تحت فريق واحد", "رؤية إبداعية واحدة من المنصة إلى المونتاج النهائي", "تصحيح الألوان ومزج الصوت داخل الشركة", "جهة تواصل واحدة للفعالية كلها"],
      cta: "خططوا مع فريق واحد",
    },
    process: {
      kicker: "كيف نعمل", title: "من أول رسالة إلى المونتاج النهائي",
      steps: [
        { t: "أرسلوا استفساركم", d: "أخبرونا بالتاريخ والمكان والأسلوب الذي تتخيلونه." },
        { t: "نصوغ القصة", d: "نخطط المنصة والتغطية والجدول حول فعاليتكم." },
        { t: "نسلّم", d: "تغطية في الموقع ثم ملفات محررة بصيغ متعددة." },
      ],
    },
    final: { title: "فعاليتكم تستحق فريقاً واحداً يتابعها حتى النهاية.", sub: "راسلونا على واتساب أو أرسلوا استفساراً، وسنردّ عليكم على واتساب.", cta: "خططوا لفعاليتكم" },
    sticky: "تحدثوا معنا على واتساب",
  },
} satisfies Record<Lang, unknown>;