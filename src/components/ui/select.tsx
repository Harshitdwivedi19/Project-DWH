// "use client";

// import * as React from "react";
// import {
//   Select,
//   SelectTrigger,
//   SelectValue,
//   SelectContent,
//   SelectItem,
// } from "@base-ui/react/select";
// import { ChevronDown } from "lucide-react";

// import { cn } from "@/lib/utils";

// function AppSelect({
//   value,
//   onValueChange,
//   placeholder,
//   options,
// }: {
//   value?: string;
//   onValueChange?: (value: string) => void;
//   placeholder?: string;
//   options: string[];
// }) {
//   return (
//     <Select value={value} onValueChange={onValueChange}>
//       <SelectTrigger
//         className={cn(
//           "flex h-12 w-full items-center justify-between rounded-xl border border-input bg-transparent px-4 text-sm outline-none transition-colors",
//           "focus-visible:border-ring focus-visible:ring-3 focus-visible:ring-ring/50",
//           "dark:bg-input/30"
//         )}
//       >
//         <SelectValue placeholder={placeholder} />
//         <ChevronDown className="h-4 w-4 opacity-60" />
//       </SelectTrigger>

//       <SelectContent
//         className="
//           z-50
//           overflow-hidden
//           rounded-xl
//           border
//           border-border
//           bg-popover
//           p-1
//           shadow-xl
//         "
//       >
//         {options.map((option) => (
//           <SelectItem
//             key={option}
//             value={option}
//             className="
//               cursor-pointer
//               rounded-lg
//               px-3
//               py-2
//               text-sm
//               outline-none
//               transition-colors
//               hover:bg-accent
//               data-[highlighted]:bg-accent
//             "
//           >
//             {option}
//           </SelectItem>
//         ))}
//       </SelectContent>
//     </Select>
//   );
// }

// export { AppSelect };