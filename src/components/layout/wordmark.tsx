import Link from "next/link";
import Image from "next/image";

export function Wordmark() {
  return (
    <Link href="/" className="wordmark" aria-label="ZhaoX. home">
      Zhao<Image className="wordmark-symbol" src="/brand/zhaox-mark.svg" width={28} height={28} alt="" /><span className="wordmark-period">.</span>
    </Link>
  );
}
