import React, { useState, useEffect } from 'react';
import {
  BookOpen,
  FileText,
  CheckCircle2,
  Circle,
  ExternalLink,
  Copy,
  Check,
  Search,
  Sparkles,
  ChevronRight,
  ChevronDown,
  HelpCircle,
  FolderArchive,
  ArrowRight,
  ArrowLeft,
  ListOrdered
} from 'lucide-react';
import { getCourseNotes, CourseNoteTopic } from '../../data/courseNotesData';

interface CourseNotesViewerProps {
  courseSlug: string;
  courseTitle: string;
  onBackToCourse?: () => void;
}

export const CourseNotesViewer: React.FC<CourseNotesViewerProps> = ({
  courseSlug,
  courseTitle,
  onBackToCourse
}) => {
  const notesResource = getCourseNotes(courseSlug, courseTitle);
  const [selectedTopicId, setSelectedTopicId] = useState<string>(
    notesResource.topics[0]?.id || ''
  );
  const [searchQuery, setSearchQuery] = useState('');
  const [completedTopicIds, setCompletedTopicIds] = useState<string[]>([]);
  const [copiedCode, setCopiedCode] = useState(false);
  const [revealedQuestions, setRevealedQuestions] = useState<Record<number, boolean>>({});

  const storageKey = `course_notes_completed_${courseSlug}`;

  // Load completed topics from localStorage
  useEffect(() => {
    try {
      const saved = localStorage.getItem(storageKey);
      if (saved) {
        setCompletedTopicIds(JSON.parse(saved));
      }
    } catch {
      // ignore
    }
  }, [storageKey]);

  // Toggle completion
  const toggleTopicCompletion = (topicId: string) => {
    setCompletedTopicIds(prev => {
      const next = prev.includes(topicId)
        ? prev.filter(id => id !== topicId)
        : [...prev, topicId];
      try {
        localStorage.setItem(storageKey, JSON.stringify(next));
      } catch {
        // ignore
      }
      return next;
    });
  };

  const currentTopic: CourseNoteTopic | undefined =
    notesResource.topics.find(t => t.id === selectedTopicId) || notesResource.topics[0];

  const currentTopicIndex = notesResource.topics.findIndex(t => t.id === selectedTopicId);

  const filteredTopics = notesResource.topics.filter(
    t =>
      t.title.toLowerCase().includes(searchQuery.toLowerCase()) ||
      t.chapter.toLowerCase().includes(searchQuery.toLowerCase()) ||
      t.summary.toLowerCase().includes(searchQuery.toLowerCase())
  );

  const completionPct = notesResource.topics.length > 0
    ? Math.round((completedTopicIds.length / notesResource.topics.length) * 100)
    : 0;

  const handleCopyCode = (code: string) => {
    navigator.clipboard.writeText(code);
    setCopiedCode(true);
    setTimeout(() => setCopiedCode(false), 2000);
  };

  const toggleQuestionReveal = (idx: number) => {
    setRevealedQuestions(prev => ({
      ...prev,
      [idx]: !prev[idx]
    }));
  };

  return (
    <div className="bg-white rounded-3xl border border-slate-200/90 shadow-sm overflow-hidden">
      {/* Top Header Banner */}
      <div className="bg-gradient-to-r from-slate-900 via-indigo-950 to-slate-900 text-white p-6 sm:p-8">
        <div className="flex flex-col md:flex-row md:items-center justify-between gap-4">
          <div>
            <div className="flex items-center gap-2 mb-2">
              <span className="px-3 py-1 rounded-full text-xs font-bold bg-indigo-500/20 text-indigo-300 border border-indigo-400/30 flex items-center gap-1.5">
                <BookOpen size={13} />
                Course Notes & Study Materials
              </span>
              {notesResource.departmentCode && (
                <span className="px-2.5 py-0.5 rounded-full text-xs font-medium bg-white/10 text-slate-300">
                  {notesResource.departmentCode}
                </span>
              )}
            </div>
            <h2 className="text-2xl sm:text-3xl font-extrabold text-white">
              {notesResource.courseTitle}
            </h2>
            <p className="text-xs sm:text-sm text-slate-300 mt-1">
              Topic-wise conceptual notes, code examples, interview Q&A, and official lecture materials.
            </p>
          </div>

          {/* Google Drive Notes Button (From cselnr223.ccbp.tech) */}
          {notesResource.driveFolderUrl && (
            <a
              href={notesResource.driveFolderUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center justify-center gap-2 px-5 py-3 rounded-2xl bg-emerald-600 hover:bg-emerald-500 text-white font-bold text-xs sm:text-sm shadow-lg shadow-emerald-950/40 transition-all hover:scale-102 self-start md:self-center shrink-0 border border-emerald-400/30"
            >
              <FolderArchive size={17} />
              <span>Open Official Google Drive Notes</span>
              <ExternalLink size={14} className="opacity-80" />
            </a>
          )}
        </div>

        {/* Reading Progress Indicator */}
        <div className="mt-6 pt-5 border-t border-white/10 flex flex-col sm:flex-row sm:items-center justify-between gap-3">
          <div className="flex items-center gap-3">
            <div className="w-36 sm:w-48 bg-white/10 h-2.5 rounded-full overflow-hidden">
              <div
                className="bg-emerald-400 h-full rounded-full transition-all duration-500"
                style={{ width: `${completionPct}%` }}
              />
            </div>
            <span className="text-xs font-bold text-emerald-300">
              {completedTopicIds.length} of {notesResource.topics.length} topics read ({completionPct}%)
            </span>
          </div>
          {notesResource.curriculumSource && (
            <span className="text-[11px] text-slate-400 font-medium">
              Curriculum Source: {notesResource.curriculumSource}
            </span>
          )}
        </div>
      </div>

      {/* Main Dual-Column Content */}
      <div className="grid grid-cols-1 lg:grid-cols-12 min-h-[600px]">
        {/* Left Sidebar: Topics Navigation */}
        <div className="lg:col-span-4 border-r border-slate-200 bg-slate-50/60 p-4 sm:p-5 flex flex-col">
          {/* Search Box */}
          <div className="relative mb-4">
            <Search className="w-4 h-4 text-slate-400 absolute left-3 top-1/2 -translate-y-1/2 pointer-events-none" />
            <input
              type="text"
              value={searchQuery}
              onChange={e => setSearchQuery(e.target.value)}
              placeholder="Search topics or chapters..."
              className="w-full text-xs pl-9 pr-3 py-2 bg-white border border-slate-200 rounded-xl focus:outline-none focus:ring-2 focus:ring-indigo-500 transition-all"
            />
          </div>

          {/* Topics List */}
          <div className="flex-1 space-y-2 overflow-y-auto max-h-[500px] lg:max-h-[700px] pr-1">
            {filteredTopics.map((topic, idx) => {
              const isSelected = topic.id === selectedTopicId;
              const isCompleted = completedTopicIds.includes(topic.id);
              return (
                <div
                  key={topic.id}
                  onClick={() => setSelectedTopicId(topic.id)}
                  className={`p-3.5 rounded-2xl border transition-all cursor-pointer flex items-start gap-3 text-left ${
                    isSelected
                      ? 'bg-white border-indigo-500 shadow-md shadow-indigo-100/50 ring-1 ring-indigo-500'
                      : 'bg-white/80 hover:bg-white border-slate-200/80 hover:border-slate-300'
                  }`}
                >
                  <button
                    type="button"
                    onClick={e => {
                      e.stopPropagation();
                      toggleTopicCompletion(topic.id);
                    }}
                    className="mt-0.5 shrink-0 text-slate-300 hover:text-emerald-600 transition-colors"
                  >
                    {isCompleted ? (
                      <CheckCircle2 className="w-5 h-5 text-emerald-500 fill-emerald-50" />
                    ) : (
                      <Circle className="w-5 h-5 text-slate-300" />
                    )}
                  </button>

                  <div className="flex-1 min-w-0">
                    <span className="text-[10px] font-bold uppercase tracking-wider text-indigo-600 block line-clamp-1">
                      {topic.chapter}
                    </span>
                    <h4
                      className={`text-xs sm:text-sm font-bold line-clamp-1 ${
                        isSelected ? 'text-indigo-900' : 'text-slate-800'
                      }`}
                    >
                      {topic.title}
                    </h4>
                    <p className="text-[11px] text-slate-500 line-clamp-2 mt-1">
                      {topic.summary}
                    </p>
                    <div className="flex items-center gap-2 mt-2 text-[10px] text-slate-400 font-medium">
                      <span>⏱️ {topic.readTimeMinutes} min read</span>
                      {topic.codeSnippet && <span>· 💻 Code Example</span>}
                      {topic.interviewQuestions?.length > 0 && (
                        <span>· 🎯 {topic.interviewQuestions.length} Q&A</span>
                      )}
                    </div>
                  </div>

                  <ChevronRight
                    size={16}
                    className={`shrink-0 transition-transform ${
                      isSelected ? 'text-indigo-600 translate-x-0.5' : 'text-slate-300'
                    }`}
                  />
                </div>
              );
            })}

            {filteredTopics.length === 0 && (
              <div className="text-center py-10 text-slate-400 text-xs">
                No topics matching "{searchQuery}"
              </div>
            )}
          </div>
        </div>

        {/* Right Main Panel: Selected Topic Content */}
        <div className="lg:col-span-8 p-6 sm:p-8 flex flex-col justify-between">
          {currentTopic ? (
            <div>
              {/* Topic Meta Header */}
              <div className="flex flex-wrap items-center justify-between gap-3 pb-5 border-b border-slate-100 mb-6">
                <div>
                  <span className="text-xs font-bold uppercase tracking-wider text-indigo-600 bg-indigo-50 px-3 py-1 rounded-full border border-indigo-100">
                    {currentTopic.chapter}
                  </span>
                  <h3 className="text-xl sm:text-2xl font-black text-slate-900 mt-2">
                    {currentTopic.title}
                  </h3>
                </div>

                {/* Mark as Completed Button */}
                <button
                  onClick={() => toggleTopicCompletion(currentTopic.id)}
                  className={`inline-flex items-center gap-2 px-4 py-2 rounded-xl text-xs font-bold transition-all border ${
                    completedTopicIds.includes(currentTopic.id)
                      ? 'bg-emerald-50 text-emerald-700 border-emerald-200 hover:bg-emerald-100'
                      : 'bg-slate-50 text-slate-700 border-slate-200 hover:bg-indigo-50 hover:text-indigo-700 hover:border-indigo-200'
                  }`}
                >
                  {completedTopicIds.includes(currentTopic.id) ? (
                    <>
                      <CheckCircle2 size={16} className="text-emerald-600" />
                      <span>Completed</span>
                    </>
                  ) : (
                    <>
                      <Circle size={16} />
                      <span>Mark as Completed</span>
                    </>
                  )}
                </button>
              </div>

              {/* Summary Callout */}
              <div className="p-4 rounded-2xl bg-indigo-50/70 border border-indigo-100/90 mb-6 flex items-start gap-3">
                <Sparkles className="w-5 h-5 text-indigo-600 shrink-0 mt-0.5" />
                <div>
                  <h4 className="text-xs font-bold text-indigo-900 uppercase tracking-wider mb-0.5">
                    Topic Overview
                  </h4>
                  <p className="text-xs sm:text-sm text-indigo-950/80 leading-relaxed">
                    {currentTopic.summary}
                  </p>
                </div>
              </div>

              {/* Conceptual Explanation */}
              <div className="prose prose-slate max-w-none mb-8">
                <h4 className="text-sm font-bold uppercase tracking-wider text-slate-400 mb-3 flex items-center gap-1.5">
                  <FileText size={15} className="text-indigo-500" />
                  Detailed Concept Explanation
                </h4>
                <div className="text-slate-700 text-sm sm:text-base leading-relaxed space-y-4 whitespace-pre-line bg-slate-50/50 p-5 rounded-2xl border border-slate-200/60">
                  {currentTopic.conceptExplanation}
                </div>
              </div>

              {/* Code Snippet (if present) */}
              {currentTopic.codeSnippet && (
                <div className="mb-8">
                  <div className="flex items-center justify-between bg-slate-900 text-slate-300 px-4 py-2.5 rounded-t-2xl text-xs font-mono">
                    <span className="uppercase font-bold text-indigo-400">
                      💻 {currentTopic.codeSnippet.language} Code Example
                    </span>
                    <button
                      onClick={() => handleCopyCode(currentTopic.codeSnippet!.code)}
                      className="inline-flex items-center gap-1 text-[11px] text-slate-400 hover:text-white transition-colors bg-white/10 px-2.5 py-1 rounded-lg"
                    >
                      {copiedCode ? (
                        <>
                          <Check size={12} className="text-emerald-400" />
                          <span className="text-emerald-400 font-bold">Copied!</span>
                        </>
                      ) : (
                        <>
                          <Copy size={12} />
                          <span>Copy Code</span>
                        </>
                      )}
                    </button>
                  </div>
                  <pre className="bg-slate-950 text-emerald-300 p-5 rounded-b-2xl overflow-x-auto text-xs sm:text-sm font-mono leading-relaxed border-x border-b border-slate-800">
                    <code>{currentTopic.codeSnippet.code}</code>
                  </pre>
                  {currentTopic.codeSnippet.explanation && (
                    <p className="text-xs text-slate-500 mt-2 italic px-1">
                      💡 {currentTopic.codeSnippet.explanation}
                    </p>
                  )}
                </div>
              )}

              {/* Key Takeaways / Cheat Sheet */}
              {currentTopic.keyTakeaways?.length > 0 && (
                <div className="mb-8 bg-amber-50/60 border border-amber-200/80 rounded-2xl p-5">
                  <h4 className="text-xs font-bold uppercase tracking-wider text-amber-900 mb-3 flex items-center gap-1.5">
                    <ListOrdered size={15} className="text-amber-600" />
                    Key Takeaways & Exam Points to Remember
                  </h4>
                  <ul className="space-y-2">
                    {currentTopic.keyTakeaways.map((item, idx) => (
                      <li key={idx} className="flex items-start gap-2.5 text-xs sm:text-sm text-amber-950/90">
                        <CheckCircle2 size={16} className="text-amber-600 shrink-0 mt-0.5" />
                        <span>{item}</span>
                      </li>
                    ))}
                  </ul>
                </div>
              )}

              {/* Important Interview Questions & Answers */}
              {currentTopic.interviewQuestions?.length > 0 && (
                <div className="mb-8">
                  <h4 className="text-sm font-bold uppercase tracking-wider text-slate-800 mb-3 flex items-center gap-1.5">
                    <HelpCircle size={16} className="text-indigo-600" />
                    Top Technical Interview Questions
                  </h4>
                  <div className="space-y-3">
                    {currentTopic.interviewQuestions.map((qa, idx) => {
                      const isRevealed = revealedQuestions[idx];
                      return (
                        <div
                          key={idx}
                          className="border border-slate-200 rounded-2xl overflow-hidden bg-white shadow-2xs"
                        >
                          <button
                            onClick={() => toggleQuestionReveal(idx)}
                            className="w-full text-left p-4 bg-slate-50/80 hover:bg-slate-100 flex items-center justify-between gap-3 text-xs sm:text-sm font-bold text-slate-900 transition-colors"
                          >
                            <span className="flex items-center gap-2">
                              <span className="w-6 h-6 rounded-lg bg-indigo-100 text-indigo-700 flex items-center justify-center text-xs font-extrabold shrink-0">
                                Q{idx + 1}
                              </span>
                              <span>{qa.question}</span>
                            </span>
                            <ChevronDown
                              size={16}
                              className={`shrink-0 text-slate-400 transition-transform ${
                                isRevealed ? 'rotate-180 text-indigo-600' : ''
                              }`}
                            />
                          </button>
                          {isRevealed && (
                            <div className="p-4 bg-white border-t border-slate-100 text-xs sm:text-sm text-slate-700 leading-relaxed">
                              <span className="font-bold text-emerald-700 block mb-1">
                                Detailed Answer:
                              </span>
                              {qa.answer}
                            </div>
                          )}
                        </div>
                      );
                    })}
                  </div>
                </div>
              )}

              {/* Practical Hands-on Exercise */}
              {currentTopic.practicalExercise && (
                <div className="p-5 rounded-2xl bg-slate-900 text-white mb-6">
                  <h4 className="text-xs font-bold uppercase tracking-wider text-indigo-400 mb-1 flex items-center gap-1.5">
                    <span>⚡ Hands-on Practice Exercise</span>
                  </h4>
                  <p className="text-xs sm:text-sm text-slate-300 leading-relaxed">
                    {currentTopic.practicalExercise}
                  </p>
                </div>
              )}
            </div>
          ) : (
            <div className="text-center py-20 text-slate-400">Select a topic from the left</div>
          )}

          {/* Navigation Controls: Previous / Next */}
          <div className="pt-6 border-t border-slate-200 flex items-center justify-between gap-4 mt-6">
            <button
              disabled={currentTopicIndex <= 0}
              onClick={() => {
                if (currentTopicIndex > 0) {
                  setSelectedTopicId(notesResource.topics[currentTopicIndex - 1].id);
                }
              }}
              className="inline-flex items-center gap-2 px-4 py-2.5 rounded-xl border border-slate-200 text-xs sm:text-sm font-bold text-slate-600 hover:text-slate-900 hover:bg-slate-50 disabled:opacity-30 disabled:pointer-events-none transition-all"
            >
              <ArrowLeft size={16} />
              <span>Previous Topic</span>
            </button>

            <button
              disabled={currentTopicIndex >= notesResource.topics.length - 1}
              onClick={() => {
                if (currentTopicIndex < notesResource.topics.length - 1) {
                  setSelectedTopicId(notesResource.topics[currentTopicIndex + 1].id);
                }
              }}
              className="inline-flex items-center gap-2 px-5 py-2.5 rounded-xl bg-indigo-600 hover:bg-indigo-700 text-white text-xs sm:text-sm font-bold shadow-sm shadow-indigo-200 disabled:opacity-30 disabled:pointer-events-none transition-all"
            >
              <span>Next Topic</span>
              <ArrowRight size={16} />
            </button>
          </div>
        </div>
      </div>
    </div>
  );
};
