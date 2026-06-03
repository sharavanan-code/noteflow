

package com.noteflow.noteflow_backend.ai.prompts;

public class PromptTemplates {

    public static final String NOTE_SUMMARY =

            """
            Summarize this note professionally:

            %s
            """;

    public static final String TASK_PLANNER =

            """
            Create a productivity task plan:

            %s
            """;

    public static final String PRODUCTIVITY_SUGGESTION =

            """
            Analyze this productivity data and give suggestions:

            %s
            """;
}