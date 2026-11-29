# AI Workflow Comparison

## Overview

For this exercise, I implemented the same React settings form feature using two different AI prompting approaches. The purpose was to compare the quality of results between a vague prompt and a structured prompt while observing the overall development workflow.

## Round 1 – Vague Prompt

In the first round, I used a simple prompt without providing any project context, requirements, or constraints. The AI generated a working implementation, but it made several assumptions about the project structure and existing files. The generated code required more manual review because some parts did not fully match the intended implementation. Validation rules and accessibility considerations were also less complete.

## Round 2 – Structured Prompt

For the second round, I used a detailed prompt that included project context, file references, validation requirements, accessibility expectations, testing instructions, and a verification step. The AI followed the requirements much more accurately. It created better organized code, implemented stronger validation using Zod, added accessibility improvements, generated tests, and verified the project by running lint, tests, and type checking before finishing.

## Comparison

The structured workflow produced more reliable results with fewer manual corrections. Validation logic was more complete, accessibility features were better implemented, and the generated code followed a cleaner project structure. Although writing the detailed prompt required more time initially, it reduced the overall review and debugging effort.

## AI Mistake Found

During the structured implementation, the generated tests initially failed because cleanup between tests was not configured correctly. The issue was identified through verification, and the AI updated the testing configuration before rerunning the test suite successfully. This demonstrated the importance of including verification steps instead of accepting generated code without checking it.

## Conclusion

This exercise showed that prompt quality has a direct impact on development quality. A structured prompt with clear requirements, verification, and testing produced more maintainable code while reducing manual review effort. Going forward, I will prefer a structured AI workflow instead of relying on short, generic prompts.
