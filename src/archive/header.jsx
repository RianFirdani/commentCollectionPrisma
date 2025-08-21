import Link from "next/link";

export default function Header({ LinkTitle, Link: linkHref, Title }) {
  return (
    <div className="flex flex-row justify-between text-black text-2xl p-2 items-center">
      <h3>{Title}</h3>
      {LinkTitle && linkHref && (
        <Link
          href={linkHref}
          className="hover:text-indigo-500 transition-all underline cursor-pointer"
        >
          {LinkTitle}
        </Link>
      )}
    </div>
  );
}
