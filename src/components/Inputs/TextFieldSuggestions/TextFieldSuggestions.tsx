import { InputAdornment, Stack, TextField, TextFieldProps } from "@mui/material";
import ChipFilter from "@/components/Inputs/ChipFilter/ChipFilter";

export type TextFieldSuggestionsProps = TextFieldProps & {
  /**
   * The texts offered as chips under what is typed, inside the field's outline. None leaves a plain field
   */
  suggestions?: string[];
  /**
   * The suggestion the field's text holds, shown as picked
   */
  pickedSuggestion?: string;
  /**
   * A suggestion tapped: what it does to the field's text is the consumer's
   */
  onSuggestionClick?: (suggestion: string) => void;
};

// Stacks the text and the suggestions under it, both inside the field's outline
const SUGGESTIONS_LAYOUT_SX = {
  "& .MuiInputAdornment-root": { height: "auto", marginLeft: 0, marginTop: 1.5, maxHeight: "none" },
  "& .MuiInputBase-root": { alignItems: "stretch", flexDirection: "column" },
};

/**
 * A text field that offers usual texts as chips inside its outline, under what is typed: a tap answers without typing,
 * and nothing has to be picked.
 */
const TextFieldSuggestions = ({
  onSuggestionClick,
  pickedSuggestion,
  slotProps,
  sx,
  suggestions = [],
  ...props
}: TextFieldSuggestionsProps) => {
  if (!suggestions.length) {
    return <TextField slotProps={slotProps} sx={sx} {...props} />;
  }

  return (
    <TextField
      sx={[SUGGESTIONS_LAYOUT_SX, ...(Array.isArray(sx) ? sx : [sx])]}
      slotProps={{
        ...slotProps,
        input: {
          ...slotProps?.input,
          endAdornment: (
            <InputAdornment position="end">
              <Stack direction="row" spacing={1} flexWrap="wrap" useFlexGap>
                {suggestions.map((suggestion) => (
                  <ChipFilter
                    key={suggestion}
                    label={suggestion}
                    disabled={props.disabled}
                    checked={pickedSuggestion === suggestion}
                    onCheckedChange={() => onSuggestionClick?.(suggestion)}
                  />
                ))}
              </Stack>
            </InputAdornment>
          ),
        },
      }}
      {...props}
    />
  );
};

export default TextFieldSuggestions;
