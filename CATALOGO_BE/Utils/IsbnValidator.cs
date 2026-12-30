namespace CATALOGO_BE.Utils;

public static class IsbnValidator
{
    // tira hífenes e espaços: "978-0-14-032872-1" -> "9780140328721"
    public static string Normalize(string? isbn)
    {
        if (isbn is null) return "";
        return new string(isbn.Where(c => c != '-' && c != ' ').ToArray()).ToUpper();
    }

    public static bool IsValid(string? isbn)
    {
        if (isbn is null) return false;
        if (isbn.Length == 10) return IsValidIsbn10(isbn);
        if (isbn.Length == 13) return IsValidIsbn13(isbn);
        return false;
    }

    private static bool IsValidIsbn10(string isbn)
    {
        // 9 dígitos + dígito de controlo (0-9 ou X, que vale 10)
        if (!isbn.Take(9).All(char.IsAsciiDigit)) return false;
        if (!char.IsAsciiDigit(isbn[9]) && isbn[9] != 'X') return false;

        int sum = 0;
        for (int i = 0; i < 10; i++)
        {
            int digit = isbn[i] == 'X' ? 10 : isbn[i] - '0';
            sum += digit * (10 - i);            // pesos 10, 9, 8, ..., 1
        }

        return sum % 11 == 0;
    }

    private static bool IsValidIsbn13(string isbn)
    {
        if (!isbn.All(char.IsAsciiDigit)) return false;

        int sum = 0;
        for (int i = 0; i < 13; i++)
        {
            int digit = isbn[i] - '0';
            sum += (i % 2 == 0) ? digit : digit * 3;    // pesos 1, 3, 1, 3, ...
        }

        return sum % 10 == 0;
    }
}