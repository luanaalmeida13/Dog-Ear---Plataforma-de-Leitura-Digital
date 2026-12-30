namespace CATALOGO_BE.Utils;
public class BadGatewayException : System.Exception
{
    public BadGatewayException(){}
    public BadGatewayException(string message) : base(message){}
    public BadGatewayException(string message, System.Exception inner) : base(message, inner) {}
}