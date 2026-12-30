namespace CATALOGO_BE.Utils;

public static class NipcValidator
{
    public static bool IsValid(string? nipc)
    {
        if (nipc is null || nipc.Length != 9 || !nipc.All(char.IsAsciiDigit)) return false;

        int sum = 0;
        for (int i = 0; i < 8; i++)
        {
            sum += (nipc[i] - '0') * (9 - i);   // pesos 9, 8, 7, ..., 2
        }

        int check = 11 - (sum % 11);
        if (check >= 10) check = 0;             // 10 e 11 passam a 0

        return check == nipc[8] - '0';
    }
}