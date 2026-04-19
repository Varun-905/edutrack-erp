import { Button } from "@/components/ui/button";
import { Label } from "@/components/ui/label";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";
import { Textarea } from "@/components/ui/textarea";
import { Star } from "lucide-react";
import { useState } from "react";
import { toast } from "sonner";

const SUBJECTS = [
  "Data Structures & Algorithms (CS301)",
  "Database Management Systems (CS302)",
  "Operating Systems (CS303)",
  "Computer Networks (CS304)",
  "Software Engineering (CS305)",
  "Web Technologies (CS306)",
];

const FEEDBACK_CATEGORIES = [
  { value: "teaching", label: "Teaching Quality" },
  { value: "syllabus", label: "Syllabus Coverage" },
  { value: "infrastructure", label: "Infrastructure / Labs" },
  { value: "faculty", label: "Faculty Responsiveness" },
  { value: "general", label: "General Feedback" },
];

function StarRating({
  value,
  onChange,
}: { value: number; onChange: (v: number) => void }) {
  const [hover, setHover] = useState(0);
  return (
    <fieldset className="flex items-center gap-1 border-0 p-0 m-0">
      <legend className="sr-only">Rating</legend>
      {[1, 2, 3, 4, 5].map((star) => (
        <button
          type="button"
          key={star}
          onClick={() => onChange(star)}
          onMouseEnter={() => setHover(star)}
          onMouseLeave={() => setHover(0)}
          aria-label={`Rate ${star} star${star > 1 ? "s" : ""}`}
          data-ocid={`student_feedback.star.${star}`}
          className="transition-transform hover:scale-110 focus:outline-none"
        >
          <Star
            size={28}
            className={`transition-colors ${star <= (hover || value) ? "text-amber-400 fill-amber-400" : "text-muted-foreground/30"}`}
          />
        </button>
      ))}
    </fieldset>
  );
}

const RATING_LABELS = [
  "",
  "Poor",
  "Below Average",
  "Average",
  "Good",
  "Excellent",
];

export default function StudentFeedback() {
  const [subject, setSubject] = useState("");
  const [category, setCategory] = useState("");
  const [rating, setRating] = useState(0);
  const [comments, setComments] = useState("");
  const [submitted, setSubmitted] = useState(false);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!subject || !category || rating === 0) {
      toast.error("Please fill all required fields and provide a rating.");
      return;
    }
    setSubmitted(true);
    toast.success("Feedback submitted successfully! Thank you.");
  };

  const handleReset = () => {
    setSubject("");
    setCategory("");
    setRating(0);
    setComments("");
    setSubmitted(false);
  };

  return (
    <div className="p-6 space-y-6" data-ocid="student_feedback.page">
      <h1 className="text-2xl font-bold font-display text-foreground">
        Feedback
      </h1>
      <p className="text-muted-foreground text-sm -mt-4">
        Your feedback helps us improve the quality of education. All responses
        are anonymous.
      </p>

      {submitted ? (
        <div
          className="data-card text-center py-14"
          data-ocid="student_feedback.success_state"
        >
          <div className="w-16 h-16 rounded-full bg-emerald-100 flex items-center justify-center mx-auto mb-4">
            <Star size={32} className="text-emerald-600 fill-emerald-600" />
          </div>
          <h2 className="text-xl font-bold text-foreground">Thank You!</h2>
          <p className="text-muted-foreground text-sm mt-2">
            Your feedback has been recorded successfully.
          </p>
          <Button
            className="mt-6"
            onClick={handleReset}
            data-ocid="student_feedback.reset_button"
          >
            Submit Another Feedback
          </Button>
        </div>
      ) : (
        <form onSubmit={handleSubmit} className="data-card space-y-6 max-w-2xl">
          {/* Subject */}
          <div className="space-y-2">
            <Label htmlFor="feedback-subject" className="text-sm font-medium">
              Subject <span className="text-red-500">*</span>
            </Label>
            <Select value={subject} onValueChange={setSubject}>
              <SelectTrigger
                id="feedback-subject"
                data-ocid="student_feedback.subject.select"
              >
                <SelectValue placeholder="Select a subject" />
              </SelectTrigger>
              <SelectContent>
                {SUBJECTS.map((s) => (
                  <SelectItem key={s} value={s}>
                    {s}
                  </SelectItem>
                ))}
              </SelectContent>
            </Select>
          </div>

          {/* Category */}
          <div className="space-y-2">
            <Label htmlFor="feedback-category" className="text-sm font-medium">
              Feedback Category <span className="text-red-500">*</span>
            </Label>
            <Select value={category} onValueChange={setCategory}>
              <SelectTrigger
                id="feedback-category"
                data-ocid="student_feedback.category.select"
              >
                <SelectValue placeholder="Select category" />
              </SelectTrigger>
              <SelectContent>
                {FEEDBACK_CATEGORIES.map((c) => (
                  <SelectItem key={c.value} value={c.value}>
                    {c.label}
                  </SelectItem>
                ))}
              </SelectContent>
            </Select>
          </div>

          {/* Rating */}
          <div className="space-y-2">
            <p className="text-sm font-medium">
              Rating <span className="text-red-500">*</span>
            </p>
            <StarRating value={rating} onChange={setRating} />
            {rating > 0 && (
              <p className="text-sm text-amber-600 font-medium">
                {RATING_LABELS[rating]}
              </p>
            )}
          </div>

          {/* Comments */}
          <div className="space-y-2">
            <Label htmlFor="feedback-comments" className="text-sm font-medium">
              Comments
            </Label>
            <Textarea
              id="feedback-comments"
              value={comments}
              onChange={(e) => setComments(e.target.value)}
              placeholder="Share your thoughts, suggestions, or concerns…"
              className="resize-none min-h-[120px] bg-card"
              data-ocid="student_feedback.comments.textarea"
            />
            <p className="text-xs text-muted-foreground text-right">
              {comments.length} / 500
            </p>
          </div>

          <div className="flex items-center gap-3 pt-2">
            <Button
              type="submit"
              disabled={!subject || !category || rating === 0}
              data-ocid="student_feedback.submit_button"
            >
              Submit Feedback
            </Button>
            <Button
              type="button"
              variant="outline"
              onClick={handleReset}
              data-ocid="student_feedback.cancel_button"
            >
              Clear
            </Button>
          </div>
        </form>
      )}
    </div>
  );
}
