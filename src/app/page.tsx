import Link from "next/link";
import { ChevronRight } from "lucide-react";
import { getAllPosts, getAllWorks } from "@/lib/content";
import { HomeHero } from "@/components/home-hero";
import { ScrollRise } from "@/components/motion";

export default function HomePage() {
  const recentWorks = getAllWorks().slice(0, 4);
  const recentPosts = getAllPosts().slice(0, 4);

  return (
    <div>
      <HomeHero />

      <section className="mx-auto max-w-5xl px-6 pt-36 pb-44 sm:px-8 sm:pt-52 sm:pb-64">
        <ScrollRise distance={24} scaleFrom={0.99} className="text-center">
          <h2 className="text-3xl font-medium tracking-[-0.03em] text-foreground sm:text-[40px]">
            作品
          </h2>
          <Link
            href="/works"
            className="group mt-3 inline-flex items-center gap-0.5 text-[15px] text-muted transition-colors hover:text-foreground"
          >
            <span>全部作品</span>
            <ChevronRight className="h-4 w-4 transition-transform duration-300 ease-[cubic-bezier(0.16,1,0.3,1)] group-hover:translate-x-0.5" />
          </Link>
        </ScrollRise>

        <div
          className={
            recentWorks.length === 1
              ? "mx-auto mt-20 max-w-2xl text-center sm:mt-24"
              : "mx-auto mt-20 grid max-w-4xl grid-cols-1 gap-x-16 gap-y-16 sm:mt-24 md:grid-cols-2"
          }
        >
          {recentWorks.map((work) => {
            const isSingle = recentWorks.length === 1;
            return (
              <ScrollRise key={work.slug} distance={32} scaleFrom={0.985}>
                <article className="group relative flex h-full flex-col justify-between">
                  <div>
                    <h3 className="text-3xl font-medium tracking-[-0.025em] text-foreground transition-opacity duration-300 group-hover:opacity-75 sm:text-4xl">
                      <Link
                        href={`/works/${work.slug}`}
                        className="after:absolute after:inset-0 focus:outline-none"
                      >
                        {work.title}
                      </Link>
                    </h3>
                    <p
                      className={`mt-5 text-base leading-[1.85] text-muted sm:text-[17px] ${
                        isSingle ? "mx-auto max-w-xl" : ""
                      }`}
                    >
                      {work.summary}
                    </p>
                  </div>

                  <div
                    className={`mt-7 flex items-center gap-6 text-[15px] ${
                      isSingle ? "justify-center" : ""
                    }`}
                  >
                    <span className="inline-flex items-center gap-0.5 text-foreground/85 transition-colors duration-300 group-hover:text-foreground">
                      <span>进一步了解</span>
                      <ChevronRight className="h-4 w-4 transition-transform duration-300 ease-[cubic-bezier(0.16,1,0.3,1)] group-hover:translate-x-0.5" />
                    </span>

                    {work.demoUrl ? (
                      <a
                        href={work.demoUrl}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="relative z-10 text-muted transition-colors hover:text-foreground"
                      >
                        访问
                      </a>
                    ) : null}
                    {work.repoUrl ? (
                      <a
                        href={work.repoUrl}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="relative z-10 text-muted transition-colors hover:text-foreground"
                      >
                        源码
                      </a>
                    ) : null}
                  </div>
                </article>
              </ScrollRise>
            );
          })}
        </div>
      </section>

      <section className="mx-auto max-w-5xl px-6 pt-44 pb-48 sm:px-8 sm:pt-64 sm:pb-72">
        <ScrollRise distance={24} scaleFrom={0.99} className="text-center">
          <h2 className="text-3xl font-medium tracking-[-0.03em] text-foreground sm:text-[40px]">
            文章
          </h2>
          <Link
            href="/posts"
            className="group mt-3 inline-flex items-center gap-0.5 text-[15px] text-muted transition-colors hover:text-foreground"
          >
            <span>全部文章</span>
            <ChevronRight className="h-4 w-4 transition-transform duration-300 ease-[cubic-bezier(0.16,1,0.3,1)] group-hover:translate-x-0.5" />
          </Link>
        </ScrollRise>

        <ScrollRise
          distance={32}
          scaleFrom={0.985}
          className="mx-auto mt-20 max-w-2xl sm:mt-24"
        >
          <div className="space-y-14 sm:space-y-16">
            {recentPosts.map((post) => (
              <Link
                key={post.slug}
                href={`/posts/${post.slug}`}
                className="group block transition-opacity duration-300 hover:opacity-75"
              >
                <div className="flex items-baseline justify-between gap-6">
                  <h3 className="text-xl font-medium tracking-[-0.02em] text-foreground sm:text-[22px]">
                    {post.title}
                  </h3>
                  <time
                    dateTime={post.date}
                    className="shrink-0 text-sm tabular-nums text-subtle"
                  >
                    {post.date}
                  </time>
                </div>

                <p className="mt-3 line-clamp-2 text-[15px] leading-[1.8] text-muted sm:text-base">
                  {post.description}
                </p>
              </Link>
            ))}
          </div>
        </ScrollRise>
      </section>
    </div>
  );
}
