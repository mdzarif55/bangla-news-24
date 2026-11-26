import Image from "next/image";
import Link from "next/link";
import React from "react";

interface News {
  id: string;
  title: string;
  description: string;
  category: string;
  imageUrl: string;
  imageAlt: string;
}

const MainNews = ({ news }: { news: News[] }) => {
  const [firstNews, ...otherNews] = news;

  if (!firstNews) return null;

  return (
    <div className="flex flex-col gap-3 md:flex-row">
      {/* ================= MAIN NEWS ================= */}
      <Link
        href={`/news/${firstNews.id}`}
        className="group block w-full md:w-1/2"
      >
        <div className="card h-full overflow-hidden bg-base-100 shadow-sm transition-all duration-300 hover:-translate-y-1 hover:shadow-xl">
          <figure className="h-52 overflow-hidden sm:h-60 md:min-h-64 md:flex-1">
            <Image
              src={firstNews.imageUrl}
              height={600}
              width={600}
              alt={firstNews.imageAlt}
              className="h-full w-full object-cover transition-transform duration-500 group-hover:scale-105"
            />
          </figure>

          <div className="flex shrink-0 flex-col gap-2 p-4 sm:p-5">
            <p className="text-sm font-semibold text-red-600">
              {firstNews.category}
            </p>

            <h2 className="text-lg font-bold leading-7 transition-colors duration-300 group-hover:text-red-700 sm:text-xl">
              {firstNews.title}
            </h2>

            <p className="line-clamp-4 text-sm leading-6 text-gray-600 sm:text-base">
              {firstNews.description}
            </p>
          </div>
        </div>
      </Link>

      {/* ================= OTHER NEWS ================= */}
      <div className="grid w-full gap-2 md:w-1/2">
        {otherNews.slice(0, 4).map((on) => (
          <Link
            key={on.id}
            href={`/news/${on.id}`}
            className="group block"
          >
            <div className="card card-side h-full items-stretch overflow-hidden bg-base-100 shadow-sm transition-all duration-300 hover:-translate-y-0.5 hover:shadow-md">
              {on.imageUrl && (
                <figure className="min-h-24 w-28 shrink-0 overflow-hidden sm:w-32">
                  <Image
                    src={on.imageUrl}
                    height={300}
                    width={300}
                    alt={on.imageAlt || on.title}
                    className="h-full w-full object-cover transition-transform duration-500 group-hover:scale-105"
                  />
                </figure>
              )}

              <div className="flex min-w-0 flex-1 flex-col justify-center p-2.5 sm:p-3">
                <p className="text-xs font-semibold text-red-600 sm:text-sm">
                  {on.category}
                </p>

                <h2 className="mt-0.5 line-clamp-2 text-sm font-semibold leading-5 transition-colors duration-300 group-hover:text-red-700 sm:text-base sm:leading-6">
                  {on.title}
                </h2>

                {on.description && (
                  <p className="mt-1 line-clamp-2 text-xs leading-5 text-gray-600 sm:text-sm">
                    {on.description}
                  </p>
                )}
              </div>
            </div>
          </Link>
        ))}
      </div>
    </div>
  );
};

export default MainNews;