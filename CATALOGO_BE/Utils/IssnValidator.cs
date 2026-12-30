namespace CATALOGO_BE.Utils;

public static class IssnValidator
{
    // tira hífenes e espaços: "0317-8471" -> "03178471"
    public static string Normalize(string? issn)
    {
        if (issn is null) return "";
        return new string(issn.Where(c => c != '-' && c != ' ').ToArray()).ToUpper();
    }

    public static bool IsValid(string? issn)
    {
        // 7 dígitos + dígito de controlo (0-9 ou X, que vale 10)
        if (issn is null || issn.Length != 8) return false;
        if (!issn.Take(7).All(char.IsAsciiDigit)) return false;
        if (!char.IsAsciiDigit(issn[7]) && issn[7] != 'X') return false;

        int sum = 0;
        for (int i = 0; i < 8; i++)
        {
            int digit = issn[i] == 'X' ? 10 : issn[i] - '0';
            sum += digit * (8 - i);             // pesos 8, 7, 6, ..., 1
        }

        return sum % 11 == 0;
    }
}