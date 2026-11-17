// src/app/courses/page.tsx
"use client";

import { useState } from "react";
import Link from "next/link";
import { SiteHeader } from "@/components/layout/SiteHeader";
import { SiteFooter } from "@/components/layout/SiteFooter";
import { COURSES_DATA, Course } from "@/data/courses";
import { PlatformBadge, NeonPillButton } from "@/components/ui/PlatformBadge";
import {
  BookOpen,
  Search,
  ArrowRight,
  Clock,
  Award,
  TrendingUp,
  Sparkles,
  ExternalLink,
  Code2,
  Trophy,
  GraduationCap
} from "lucide-react";

export default function CoursesCatalogPage() {
  const [selectedCategory, setSelectedCategory] = useState<string>("All");
  const [selectedPlatform, setSelectedPlatform] = useState<string>("All");
  const [searchQuery, setSearchQuery] = useState<string>("");

  const categories = [
    "All",
    "AI & ML",
    "Software Development",
    "Cloud & DevOps",
    "Data & Analytics",
    "Cybersecurity",
    "Design & Product",
  ];

  const platforms = [
    "All",
    "Coursera",
    "Unstop",
    "Decode",
    "NPTEL / Swayam",
  ];

  const filteredCourses = COURSES_DATA.filter((course) => {
    const matchesCategory = selectedCategory === "All" || course.category === selectedCategory;
    const matchesPlatform =
      selectedPlatform === "All" ||
      course.platforms?.some((p) => p.name.toLowerCase().includes(selectedPlatform.toLowerCase()));
    const matchesSearch =
      course.title.toLowerCase().includes(searchQuery.toLowerCase()) ||
      course.shortDesc.toLowerCase().includes(searchQuery.toLowerCase()) ||
      course.skillsTaught.some((s) => s.toLowerCase().includes(searchQuery.toLowerCase())) ||
      course.platforms?.some((p) => p.name.toLowerCase().includes(searchQuery.toLowerCase()));
    return matchesCategory && matchesPlatform && matchesSearch;
  });

  return (
    <div className="min-h-screen flex flex-col bg-canvas text-ink">
      <SiteHeader />

      <main className="flex-1">
        {/* Hero Section */}
        <section className="bg-surface border-b border-border py-14 sm:py-16">
          <div className="max-w-[1280px] mx-auto px-4 sm:px-6 text-center space-y-4">
            <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-primary/10 border border-primary/20 text-xs font-bold text-primary">
              <BookOpen className="w-3.5 h-3.5" />
              <span>Multi-Platform Skilling Hub · Coursera · Unstop · Decode</span>
            </div>

            <h1 className="text-3xl sm:text-4xl md:text-5xl font-extrabold text-ink tracking-tight">
              High-Impact Career Courses on{" "}
              <span className="gradient-text">Top Learning Platforms</span>
            </h1>

            <p className="text-sm sm:text-base text-muted max-w-2xl mx-auto leading-relaxed">
              Curated roadmaps connecting you directly to verified industry certifications on <strong>Coursera</strong>, practical hackathons on <strong>Unstop</strong>, and immersive project sandboxes on <strong>Decode</strong>.
            </p>

            {/* Quick Metrics */}
            <div className="pt-2 flex flex-wrap items-center justify-center gap-6 text-xs font-semibold text-muted">
              <div><span className="font-bold text-ink">Coursera</span> Certified Tracks</div>
              <span>·</span>
              <div><span className="font-bold text-ink">Unstop</span> Hiring Hackathons</div>
              <span>·</span>
              <div><span className="font-bold text-ink">Decode</span> Hands-On Labs</div>
              <span>·</span>
              <div><span className="font-bold text-ink">₹5–35 LPA</span> Salary Bands</div>
            </div>

            {/* Glowing Hero Neon Pill Button - Replica of User Reference Image */}
            <div className="pt-4 flex justify-center">
              <a
                href="#catalog"
                className="btn-pill-neon btn-pill-neon-purple btn-pill-neon-lg shadow-2xl"
              >
                <span>Get Started · Explore All Courses</span>
                <ArrowRight className="w-4 h-4 ml-1" />
              </a>
            </div>
          </div>
        </section>

        {/* Featured Platform Ecosystem Partners */}
        <section className="max-w-[1280px] mx-auto px-4 sm:px-6 pt-10 pb-4">
          <div className="grid grid-cols-1 md:grid-cols-3 gap-5">
            {/* Coursera Partner Card */}
            <div className="p-6 rounded-2xl bg-surface border border-[#0056D2]/30 hover:border-[#0056D2] hover:shadow-xl transition-all flex flex-col justify-between space-y-4 group">
              <div className="space-y-3">
                <div className="flex items-center justify-between">
                  <div className="w-12 h-12 rounded-xl bg-gradient-to-br from-[#0056D2] to-[#003B95] text-white flex items-center justify-center font-black text-sm shrink-0 shadow-[0_0_15px_rgba(0,86,210,0.4)] ring-2 ring-[#0056D2]/30">
                    <GraduationCap className="w-6 h-6 text-white drop-shadow-[0_0_4px_rgba(255,255,255,0.8)]" />
                  </div>
                  <span className="text-[10px] font-bold px-2.5 py-1 rounded-full bg-blue-100 text-[#0056D2] dark:bg-blue-950 dark:text-blue-300 border border-[#0056D2]/30 uppercase tracking-wider">
                    Certifications
                  </span>
                </div>
                <div className="space-y-1">
                  <h4 className="text-base font-extrabold text-ink group-hover:text-[#0056D2] transition-colors">Coursera</h4>
                  <p className="text-xs text-muted leading-relaxed">
                    Accredited professional certifications from Google, Meta, IBM &amp; DeepLearning.AI to build verified domain authority for hiring rounds.
                  </p>
                </div>
              </div>
              <div className="pt-2">
                <NeonPillButton
                  href="https://www.coursera.org"
                  variant="blue"
                  size="md"
                  className="w-full justify-between"
                  icon={<GraduationCap className="w-4 h-4 text-white" />}
                >
                  Learn &amp; Certify on Coursera
                </NeonPillButton>
              </div>
            </div>

            {/* Unstop Partner Card */}
            <div className="p-6 rounded-2xl bg-surface border border-[#F59E0B]/30 hover:border-[#F59E0B] hover:shadow-xl transition-all flex flex-col justify-between space-y-4 group">
              <div className="space-y-3">
                <div className="flex items-center justify-between">
                  <div className="w-12 h-12 rounded-xl bg-gradient-to-br from-[#F59E0B] to-[#D97706] text-white flex items-center justify-center font-black text-sm shrink-0 shadow-[0_0_15px_rgba(245,158,11,0.4)] ring-2 ring-[#F59E0B]/30">
                    <Trophy className="w-6 h-6 text-white drop-shadow-[0_0_4px_rgba(255,255,255,0.8)]" />
                  </div>
                  <span className="text-[10px] font-bold px-2.5 py-1 rounded-full bg-amber-100 text-[#B45309] dark:bg-amber-950 dark:text-amber-300 border border-[#F59E0B]/30 uppercase tracking-wider">
                    Hackathons &amp; Hiring
                  </span>
                </div>
                <div className="space-y-1">
                  <h4 className="text-base font-extrabold text-ink group-hover:text-[#D97706] transition-colors">Unstop</h4>
                  <p className="text-xs text-muted leading-relaxed">
                    Live coding challenges, college/corporate hackathons (Tata, Flipkart, Walmart), and corporate hiring battles to prove practical competence.
                  </p>
                </div>
              </div>
              <div className="pt-2">
                <NeonPillButton
                  href="https://unstop.com/hackathons"
                  variant="amber"
                  size="md"
                  className="w-full justify-between"
                  icon={<Trophy className="w-4 h-4 text-white" />}
                >
                  Compete &amp; Get Hired on Unstop
                </NeonPillButton>
              </div>
            </div>

            {/* Decode Partner Card */}
            <div className="p-6 rounded-2xl bg-surface border border-[#7C3AED]/30 hover:border-[#7C3AED] hover:shadow-xl transition-all flex flex-col justify-between space-y-4 group">
              <div className="space-y-3">
                <div className="flex items-center justify-between">
                  <div className="w-12 h-12 rounded-xl bg-gradient-to-br from-[#7C3AED] to-[#5B21B6] text-white flex items-center justify-center font-black text-sm shrink-0 shadow-[0_0_15px_rgba(168,85,247,0.4)] ring-2 ring-[#7C3AED]/30">
                    <Code2 className="w-6 h-6 text-white drop-shadow-[0_0_4px_rgba(255,255,255,0.8)]" />
                  </div>
                  <span className="text-[10px] font-bold px-2.5 py-1 rounded-full bg-purple-100 text-[#7C3AED] dark:bg-purple-950 dark:text-purple-300 border border-[#7C3AED]/30 uppercase tracking-wider">
                    Hands-On Labs
                  </span>
                </div>
                <div className="space-y-1">
                  <h4 className="text-base font-extrabold text-ink group-hover:text-[#7C3AED] transition-colors">Decode (Decodr)</h4>
                  <p className="text-xs text-muted leading-relaxed">
                    Immersive developer bootcamps, sandbox cloud deployments, and hands-on capstone project repos with 1-on-1 industry code reviews.
                  </p>
                </div>
              </div>
              <div className="pt-2">
                <NeonPillButton
                  href="https://decodr.in"
                  variant="purple"
                  size="md"
                  className="w-full justify-between"
                  icon={<Code2 className="w-4 h-4 text-white" />}
                >
                  Build Project Labs on Decode
                </NeonPillButton>
              </div>
            </div>
          </div>
        </section>

        {/* Filter and Search Bar */}
        <section className="max-w-[1280px] mx-auto px-4 sm:px-6 pt-6 pb-4 space-y-3">
          {/* Category Pills */}
          <div className="flex flex-col md:flex-row items-center justify-between gap-4">
            <div className="flex items-center gap-1.5 overflow-x-auto w-full md:w-auto pb-2 md:pb-0 scrollbar-none">
              <span className="text-xs font-bold text-muted mr-1 shrink-0">Domain:</span>
              {categories.map((cat) => (
                <button
                  key={cat}
                  type="button"
                  onClick={() => setSelectedCategory(cat)}
                  className={`px-3.5 py-1.5 rounded-full text-xs font-semibold transition-all shrink-0 cursor-pointer ${
                    selectedCategory === cat
                      ? "bg-primary text-white shadow-sm"
                      : "bg-surface text-muted hover:text-ink border border-border hover:bg-surface-subtle"
                  }`}
                >
                  {cat}
                </button>
              ))}
            </div>

            {/* Search Input */}
            <div className="relative w-full md:w-72">
              <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-muted pointer-events-none" />
              <input
                type="text"
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                placeholder="Search courses, platforms, skills..."
                className="control-input pl-9 text-xs h-10 w-full"
              />
            </div>
          </div>

          {/* Platform Pills */}
          <div className="flex items-center gap-1.5 overflow-x-auto w-full pb-2 scrollbar-none border-t border-border/60 pt-3">
            <span className="text-xs font-bold text-muted mr-1 shrink-0">Learning Platform:</span>
            {platforms.map((plat) => (
              <button
                key={plat}
                type="button"
                onClick={() => setSelectedPlatform(plat)}
                className={`px-3 py-1 rounded-full text-xs font-semibold transition-all shrink-0 cursor-pointer ${
                  selectedPlatform === plat
                    ? "bg-accent text-white shadow-sm"
                    : "bg-surface text-muted hover:text-ink border border-border hover:bg-surface-subtle"
                }`}
              >
                {plat === "All" ? "All Platforms" : plat}
              </button>
            ))}
          </div>
        </section>

        {/* Course Cards Grid */}
        <section className="max-w-[1280px] mx-auto px-4 sm:px-6 py-6 pb-20">
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 sm:gap-8">
            {filteredCourses.map((course) => (
              <div
                key={course.slug}
                className="rounded-2xl border border-border bg-surface hover:border-primary/40 hover:shadow-lg transition-all duration-300 flex flex-col justify-between overflow-hidden group"
              >
                <div className="p-7 space-y-4">
                  {/* Top Header */}
                  <div className="flex items-start justify-between gap-2">
                    <span className="text-3xl p-2.5 rounded-xl bg-canvas border border-border/80 group-hover:scale-110 transition-transform">
                      {course.icon}
                    </span>
                    <div className="flex flex-col items-end">
                      <span className="text-[10px] font-bold px-2 py-0.5 rounded-full bg-primary-subtle text-primary uppercase tracking-wider">
                        {course.category}
                      </span>
                      <span className="text-[11px] font-extrabold text-emerald-600 dark:text-emerald-400 mt-1 flex items-center gap-1">
                        <TrendingUp className="w-3 h-3" />
                        <span>{course.salaryBand}</span>
                      </span>
                    </div>
                  </div>

                  {/* Title & Description */}
                  <div>
                    <h3 className="text-xl font-bold text-ink group-hover:text-primary transition-colors">
                      {course.title}
                    </h3>
                    <p className="text-xs text-muted leading-relaxed mt-2 line-clamp-3">
                      {course.shortDesc}
                    </p>
                  </div>

                  {/* Meta Chips */}
                  <div className="flex flex-wrap items-center gap-3 text-xs text-muted pt-2 border-t border-border/60">
                    <span className="flex items-center gap-1">
                      <Clock className="w-3.5 h-3.5 text-primary" />
                      <span>{course.duration}</span>
                    </span>
                    <span className="flex items-center gap-1">
                      <Award className="w-3.5 h-3.5 text-accent" />
                      <span>{course.level}</span>
                    </span>
                  </div>

                  {/* Learning Platforms Badges */}
                  <div className="space-y-2 pt-2">
                    <span className="text-[10px] font-bold text-muted uppercase tracking-wider block">
                      Certify &amp; Learn on Platforms:
                    </span>
                    <div className="flex flex-wrap gap-2">
                      {course.platforms?.map((p) => (
                        <PlatformBadge
                          key={p.name}
                          platform={p.name}
                          customUrl={p.url}
                          badgeText={p.badge}
                          size="sm"
                        />
                      ))}
                    </div>
                  </div>

                  {/* Skills Taught */}
                  <div className="space-y-1.5 pt-1">
                    <span className="text-[10px] font-bold text-muted uppercase tracking-wider block">Key Competencies:</span>
                    <div className="flex flex-wrap gap-1.5">
                      {course.skillsTaught.slice(0, 4).map((skill) => (
                        <span key={skill} className="px-2 py-0.5 rounded-md text-[11px] font-medium bg-canvas border border-border text-ink">
                          {skill}
                        </span>
                      ))}
                      {course.skillsTaught.length > 4 && (
                        <span className="text-[10px] text-muted self-center">
                          +{course.skillsTaught.length - 4} more
                        </span>
                      )}
                    </div>
                  </div>
                </div>

                {/* Card Action Footer */}
                <div className="p-5 bg-surface-subtle border-t border-border flex items-center justify-between gap-3">
                  <Link
                    href={`/courses/${course.slug}`}
                    className="btn-primary text-xs font-bold w-full justify-center gap-1.5"
                  >
                    <span>View Curriculum &amp; Platforms</span>
                    <ArrowRight className="w-3.5 h-3.5" />
                  </Link>
                </div>
              </div>
            ))}
          </div>

          {filteredCourses.length === 0 && (
            <div className="text-center py-16 bg-surface rounded-2xl border border-border space-y-3">
              <span className="text-3xl">🔍</span>
              <h3 className="text-base font-bold text-ink">No courses match your search</h3>
              <p className="text-xs text-muted">Try adjusting your filters or search keywords.</p>
              <button
                type="button"
                onClick={() => { setSelectedCategory("All"); setSearchQuery(""); }}
                className="btn-secondary text-xs font-semibold"
              >
                Reset Filters
              </button>
            </div>
          )}
        </section>
      </main>

      <SiteFooter />
    </div>
  );
}
