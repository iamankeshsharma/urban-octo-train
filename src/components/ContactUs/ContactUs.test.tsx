
import { render, screen, fireEvent, waitFor, act } from "@testing-library/react";
import ContactUs from "./ContactUs";
import { describe, it, expect, vi, beforeEach, afterEach } from "vitest";
import * as contactApi from "../../api/contact";

// Mock the API module
vi.mock("../../api/contact", () => ({
    submitContactForm: vi.fn(),
}));

describe("ContactUs", () => {
    const mockRender = vi.fn<
        [element: string | HTMLElement, options: TurnstileRenderOptions],
        string
    >(() => "widget-id-123");

    const mockTurnstile = {
        render: mockRender,
        remove: vi.fn(),
        reset: vi.fn(),
        getResponse: vi.fn(() => undefined),
    } satisfies Turnstile;

    // Retrieve Turnstile render options
    const getTurnstileOptions = (): TurnstileRenderOptions => {
        const options = mockRender.mock.calls[0]?.[1];

        if (!options) {
            throw new Error("Turnstile render options were not provided");
        }

        return options;
    };
    beforeEach(() => {
        vi.clearAllMocks();
        window.turnstile = mockTurnstile;
    });

    afterEach(() => {
        delete window.turnstile;
    });

    it("renders the contact form", () => {
        render(<ContactUs />);

        expect(
            screen.getByRole("heading", { name: /<ContactUs \/>/i })
        ).toBeInTheDocument();

        expect(screen.getByLabelText(/Email/i)).toBeInTheDocument();
        expect(screen.getByLabelText(/Message/i)).toBeInTheDocument();
        expect(screen.getByRole("button", { name: /Submit/i })).toBeInTheDocument();
    });

    it("initializes turnstile widget", () => {
        render(<ContactUs />);

        expect(mockTurnstile.render).toHaveBeenCalledWith(
            "#turnstile-container",
            expect.any(Object)
        );
    });

    it("shows validation errors when submitting empty form", async () => {
        render(<ContactUs />);

        const submitBtn = screen.getByRole("button", { name: /Submit/i });

        fireEvent.click(submitBtn);

        expect(await screen.findByText("Email is required")).toBeInTheDocument();
        expect(await screen.findByText("Message is required")).toBeInTheDocument();
        expect(
            await screen.findByText("Please complete the security challenge")
        ).toBeInTheDocument();
    });

    it("shows email validation error for invalid email", async () => {
        render(<ContactUs />);

        const emailInput = screen.getByLabelText(/Email/i);
        const submitBtn = screen.getByRole("button", { name: /Submit/i });

        fireEvent.change(emailInput, {
            target: { value: "invalid-email" },
        });

        fireEvent.click(submitBtn);

        expect(
            await screen.findByText("Please enter a valid email address")
        ).toBeInTheDocument();
    });

    it("submits the form successfully when inputs are valid", async () => {
        vi.mocked(contactApi.submitContactForm).mockImplementation(async () => {
            await new Promise((resolve) => setTimeout(resolve, 100));

            return {
                success: true,
                message: "Message sent successfully!",
            };
        });

        render(<ContactUs />);

        fireEvent.change(screen.getByLabelText(/Email/i), {
            target: { value: "test@example.com" },
        });

        fireEvent.change(screen.getByLabelText(/Message/i), {
            target: { value: "Hello world" },
        });

        // Simulate Turnstile completion
        const options = getTurnstileOptions();

        await act(async () => {
            options.callback?.("mock-token");
        });

        fireEvent.click(screen.getByRole("button", { name: /Submit/i }));

        expect(
            await screen.findByRole("button", { name: /Sending.../i })
        ).toBeInTheDocument();

        await waitFor(() => {
            expect(contactApi.submitContactForm).toHaveBeenCalledWith({
                email: "test@example.com",
                message: "Hello world",
                token: "mock-token",
            });
        });

        expect(
            await screen.findByText("Message sent successfully!")
        ).toBeInTheDocument();

        expect((screen.getByLabelText(/Email/i) as HTMLInputElement).value).toBe("");
        expect((screen.getByLabelText(/Message/i) as HTMLTextAreaElement).value).toBe("");
    });

    it("handles API failure", async () => {
        vi.mocked(contactApi.submitContactForm).mockImplementation(async () => {
            await new Promise((resolve) => setTimeout(resolve, 100));

            return {
                success: false,
                message: "Server error",
            };
        });

        render(<ContactUs />);

        fireEvent.change(screen.getByLabelText(/Email/i), {
            target: { value: "test@example.com" },
        });

        fireEvent.change(screen.getByLabelText(/Message/i), {
            target: { value: "Hello world" },
        });

        // Simulate Turnstile completion
        const options = getTurnstileOptions();

        await act(async () => {
            options.callback?.("mock-token");
        });

        fireEvent.click(screen.getByRole("button", { name: /Submit/i }));

        expect(
            await screen.findByRole("button", { name: /Sending.../i })
        ).toBeInTheDocument();

        await waitFor(() => {
            expect(contactApi.submitContactForm).toHaveBeenCalledWith({
                email: "test@example.com",
                message: "Hello world",
                token: "mock-token",
            });
        });

        expect(await screen.findByText("Server error")).toBeInTheDocument();

        expect(mockTurnstile.reset).toHaveBeenCalledWith("widget-id-123");
    });

    it("resets turnstile widget when token expires", async () => {
        render(<ContactUs />);

        const options = getTurnstileOptions();

        await act(async () => {
            options["expired-callback"]?.();
        });

        expect(mockTurnstile.reset).toHaveBeenCalledWith("widget-id-123");
    });
});
