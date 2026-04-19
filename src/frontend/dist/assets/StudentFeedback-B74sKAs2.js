import { c as createLucideIcon, r as reactExports, j as jsxRuntimeExports, d as Button, i as Label, S as Select, e as SelectTrigger, f as SelectValue, g as SelectContent, h as SelectItem, u as ue } from "./index-DMYoSv5f.js";
import { T as Textarea } from "./textarea-wNo8IYEg.js";
/**
 * @license lucide-react v0.511.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */
const __iconNode = [
  [
    "path",
    {
      d: "M11.525 2.295a.53.53 0 0 1 .95 0l2.31 4.679a2.123 2.123 0 0 0 1.595 1.16l5.166.756a.53.53 0 0 1 .294.904l-3.736 3.638a2.123 2.123 0 0 0-.611 1.878l.882 5.14a.53.53 0 0 1-.771.56l-4.618-2.428a2.122 2.122 0 0 0-1.973 0L6.396 21.01a.53.53 0 0 1-.77-.56l.881-5.139a2.122 2.122 0 0 0-.611-1.879L2.16 9.795a.53.53 0 0 1 .294-.906l5.165-.755a2.122 2.122 0 0 0 1.597-1.16z",
      key: "r04s7s"
    }
  ]
];
const Star = createLucideIcon("star", __iconNode);
const SUBJECTS = [
  "Data Structures & Algorithms (CS301)",
  "Database Management Systems (CS302)",
  "Operating Systems (CS303)",
  "Computer Networks (CS304)",
  "Software Engineering (CS305)",
  "Web Technologies (CS306)"
];
const FEEDBACK_CATEGORIES = [
  { value: "teaching", label: "Teaching Quality" },
  { value: "syllabus", label: "Syllabus Coverage" },
  { value: "infrastructure", label: "Infrastructure / Labs" },
  { value: "faculty", label: "Faculty Responsiveness" },
  { value: "general", label: "General Feedback" }
];
function StarRating({
  value,
  onChange
}) {
  const [hover, setHover] = reactExports.useState(0);
  return /* @__PURE__ */ jsxRuntimeExports.jsxs("fieldset", { className: "flex items-center gap-1 border-0 p-0 m-0", children: [
    /* @__PURE__ */ jsxRuntimeExports.jsx("legend", { className: "sr-only", children: "Rating" }),
    [1, 2, 3, 4, 5].map((star) => /* @__PURE__ */ jsxRuntimeExports.jsx(
      "button",
      {
        type: "button",
        onClick: () => onChange(star),
        onMouseEnter: () => setHover(star),
        onMouseLeave: () => setHover(0),
        "aria-label": `Rate ${star} star${star > 1 ? "s" : ""}`,
        "data-ocid": `student_feedback.star.${star}`,
        className: "transition-transform hover:scale-110 focus:outline-none",
        children: /* @__PURE__ */ jsxRuntimeExports.jsx(
          Star,
          {
            size: 28,
            className: `transition-colors ${star <= (hover || value) ? "text-amber-400 fill-amber-400" : "text-muted-foreground/30"}`
          }
        )
      },
      star
    ))
  ] });
}
const RATING_LABELS = [
  "",
  "Poor",
  "Below Average",
  "Average",
  "Good",
  "Excellent"
];
function StudentFeedback() {
  const [subject, setSubject] = reactExports.useState("");
  const [category, setCategory] = reactExports.useState("");
  const [rating, setRating] = reactExports.useState(0);
  const [comments, setComments] = reactExports.useState("");
  const [submitted, setSubmitted] = reactExports.useState(false);
  const handleSubmit = (e) => {
    e.preventDefault();
    if (!subject || !category || rating === 0) {
      ue.error("Please fill all required fields and provide a rating.");
      return;
    }
    setSubmitted(true);
    ue.success("Feedback submitted successfully! Thank you.");
  };
  const handleReset = () => {
    setSubject("");
    setCategory("");
    setRating(0);
    setComments("");
    setSubmitted(false);
  };
  return /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "p-6 space-y-6", "data-ocid": "student_feedback.page", children: [
    /* @__PURE__ */ jsxRuntimeExports.jsx("h1", { className: "text-2xl font-bold font-display text-foreground", children: "Feedback" }),
    /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "text-muted-foreground text-sm -mt-4", children: "Your feedback helps us improve the quality of education. All responses are anonymous." }),
    submitted ? /* @__PURE__ */ jsxRuntimeExports.jsxs(
      "div",
      {
        className: "data-card text-center py-14",
        "data-ocid": "student_feedback.success_state",
        children: [
          /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "w-16 h-16 rounded-full bg-emerald-100 flex items-center justify-center mx-auto mb-4", children: /* @__PURE__ */ jsxRuntimeExports.jsx(Star, { size: 32, className: "text-emerald-600 fill-emerald-600" }) }),
          /* @__PURE__ */ jsxRuntimeExports.jsx("h2", { className: "text-xl font-bold text-foreground", children: "Thank You!" }),
          /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "text-muted-foreground text-sm mt-2", children: "Your feedback has been recorded successfully." }),
          /* @__PURE__ */ jsxRuntimeExports.jsx(
            Button,
            {
              className: "mt-6",
              onClick: handleReset,
              "data-ocid": "student_feedback.reset_button",
              children: "Submit Another Feedback"
            }
          )
        ]
      }
    ) : /* @__PURE__ */ jsxRuntimeExports.jsxs("form", { onSubmit: handleSubmit, className: "data-card space-y-6 max-w-2xl", children: [
      /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "space-y-2", children: [
        /* @__PURE__ */ jsxRuntimeExports.jsxs(Label, { htmlFor: "feedback-subject", className: "text-sm font-medium", children: [
          "Subject ",
          /* @__PURE__ */ jsxRuntimeExports.jsx("span", { className: "text-red-500", children: "*" })
        ] }),
        /* @__PURE__ */ jsxRuntimeExports.jsxs(Select, { value: subject, onValueChange: setSubject, children: [
          /* @__PURE__ */ jsxRuntimeExports.jsx(
            SelectTrigger,
            {
              id: "feedback-subject",
              "data-ocid": "student_feedback.subject.select",
              children: /* @__PURE__ */ jsxRuntimeExports.jsx(SelectValue, { placeholder: "Select a subject" })
            }
          ),
          /* @__PURE__ */ jsxRuntimeExports.jsx(SelectContent, { children: SUBJECTS.map((s) => /* @__PURE__ */ jsxRuntimeExports.jsx(SelectItem, { value: s, children: s }, s)) })
        ] })
      ] }),
      /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "space-y-2", children: [
        /* @__PURE__ */ jsxRuntimeExports.jsxs(Label, { htmlFor: "feedback-category", className: "text-sm font-medium", children: [
          "Feedback Category ",
          /* @__PURE__ */ jsxRuntimeExports.jsx("span", { className: "text-red-500", children: "*" })
        ] }),
        /* @__PURE__ */ jsxRuntimeExports.jsxs(Select, { value: category, onValueChange: setCategory, children: [
          /* @__PURE__ */ jsxRuntimeExports.jsx(
            SelectTrigger,
            {
              id: "feedback-category",
              "data-ocid": "student_feedback.category.select",
              children: /* @__PURE__ */ jsxRuntimeExports.jsx(SelectValue, { placeholder: "Select category" })
            }
          ),
          /* @__PURE__ */ jsxRuntimeExports.jsx(SelectContent, { children: FEEDBACK_CATEGORIES.map((c) => /* @__PURE__ */ jsxRuntimeExports.jsx(SelectItem, { value: c.value, children: c.label }, c.value)) })
        ] })
      ] }),
      /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "space-y-2", children: [
        /* @__PURE__ */ jsxRuntimeExports.jsxs("p", { className: "text-sm font-medium", children: [
          "Rating ",
          /* @__PURE__ */ jsxRuntimeExports.jsx("span", { className: "text-red-500", children: "*" })
        ] }),
        /* @__PURE__ */ jsxRuntimeExports.jsx(StarRating, { value: rating, onChange: setRating }),
        rating > 0 && /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "text-sm text-amber-600 font-medium", children: RATING_LABELS[rating] })
      ] }),
      /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "space-y-2", children: [
        /* @__PURE__ */ jsxRuntimeExports.jsx(Label, { htmlFor: "feedback-comments", className: "text-sm font-medium", children: "Comments" }),
        /* @__PURE__ */ jsxRuntimeExports.jsx(
          Textarea,
          {
            id: "feedback-comments",
            value: comments,
            onChange: (e) => setComments(e.target.value),
            placeholder: "Share your thoughts, suggestions, or concerns…",
            className: "resize-none min-h-[120px] bg-card",
            "data-ocid": "student_feedback.comments.textarea"
          }
        ),
        /* @__PURE__ */ jsxRuntimeExports.jsxs("p", { className: "text-xs text-muted-foreground text-right", children: [
          comments.length,
          " / 500"
        ] })
      ] }),
      /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex items-center gap-3 pt-2", children: [
        /* @__PURE__ */ jsxRuntimeExports.jsx(
          Button,
          {
            type: "submit",
            disabled: !subject || !category || rating === 0,
            "data-ocid": "student_feedback.submit_button",
            children: "Submit Feedback"
          }
        ),
        /* @__PURE__ */ jsxRuntimeExports.jsx(
          Button,
          {
            type: "button",
            variant: "outline",
            onClick: handleReset,
            "data-ocid": "student_feedback.cancel_button",
            children: "Clear"
          }
        )
      ] })
    ] })
  ] });
}
export {
  StudentFeedback as default
};
