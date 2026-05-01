import { motion } from "framer-motion";
import aboutpic from "../../../assets/images/aboutpic.png";
import Button from "../../../components/common/Button";

const imageVariants = {
  hidden: {
    opacity: 0,
    x: -60,
  },
  visible: {
    opacity: 1,
    x: 0,
    transition: {
      duration: 0.8,
      ease: "easeOut",
    },
  },
};

const textVariants = {
  hidden: {
    opacity: 0,
    x: 60,
  },
  visible: {
    opacity: 1,
    x: 0,
    transition: {
      duration: 0.8,
      ease: "easeOut",
      delay: 0.2,
    },
  },
};

export default function AboutSection() {
  return (
    <div className="overflow-hidden bg-[rgba(248,248,248,1)]">
      <div className="container mx-auto my-12 grid max-w-7xl grid-cols-1 place-items-center gap-10 px-4 py-10 sm:my-16 sm:gap-12 sm:px-6 sm:py-12 md:px-10 lg:my-20 lg:grid-cols-2 lg:gap-14 lg:px-12 lg:place-items-center">
        <motion.img
          src={aboutpic}
          alt="من نحن — OG-Sports"
          className="h-auto w-full max-w-md object-contain sm:max-w-lg"
          variants={imageVariants}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, amount: 0.3 }}
        />

        <motion.div
          className="w-full max-w-lg font-light lg:max-w-none lg:justify-self-end"
          dir="rtl"
          variants={textVariants}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, amount: 0.3 }}
        >
          <h2 className="mb-4 text-center text-xl font-bold sm:mb-5 sm:text-2xl lg:text-right">
            من نحن
          </h2>

          <p className="mb-5 text-center text-sm leading-relaxed [word-spacing:3px] sm:text-base lg:text-right">
            سيورتفاي يقدم لكم تجربة تسوق رياضية متكاملة تجمع بين الأداء الاحترافي، الجودة العالية، والتصميم العصري — لنكون شريكك الحقيقي في كل تمرين، كل سباق، وكل تحدٍ جديد تخوضه.
          </p>

          <p className="mb-6 text-center text-sm leading-relaxed [word-spacing:3px] sm:text-base lg:text-right">
            منتجاتنا ليست مجرد ملابس أو معدات… بل أدوات أداء مصممة بعناية لتمنحك الثقة، الثبات، والراحة المطلقة أثناء الحركة.
          </p>

          <motion.div
            className="flex justify-center lg:justify-start"
            whileHover={{ scale: 1.05 }}
            transition={{ type: "spring", stiffness: 250 }}
          >
            <Button buttonName="تعرف علينا أكثر" width="w-full max-w-[200px] sm:w-[170px]" />
          </motion.div>
        </motion.div>
      </div>
    </div>
  );
}