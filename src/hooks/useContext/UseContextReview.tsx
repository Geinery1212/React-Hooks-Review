import { ThemeProvider } from "./ThemeProvider";
import ThemeButton from "./ThemeBottom";

	// Purpose: Consume context values without passing props manually.
	// When to use:
	// -When multiple components need access to the same state or configuration.
	// -Example: theme, authenticated user info, language settings.
function UseContextReview() {
    return (
        <ThemeProvider>
            <ThemeButton />
        </ThemeProvider>
    );
}

export default UseContextReview;