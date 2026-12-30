namespace CATALOGO_BE.Utils;
public class ConflictException : System.Exception
{
    public ConflictException(){}
    public ConflictException(string message) : base(message){}
    public ConflictException(string message, System.Exception inner) : base(message, inner) {}
}