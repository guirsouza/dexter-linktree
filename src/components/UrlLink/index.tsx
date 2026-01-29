import Link from 'next/link';

type UrlLinkProps = {
  value: string;
  href: string;
  backgroundColor: string;
  textColor: string;
};

export default function UrlLink({
  value,
  href,
  backgroundColor,
  textColor,
}: UrlLinkProps) {
  return (
    <Link
      href={href}
      style={{
        backgroundColor: backgroundColor,
        color: textColor,
      }}
      className='w-full py-4 rounded-lg transition-transform hover:scale-105 cursor-pointer md:text-lg font-bold text-center mb-3'
    >
      {value}
    </Link>
  );
}
