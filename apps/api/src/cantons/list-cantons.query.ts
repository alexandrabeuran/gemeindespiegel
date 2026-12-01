// Empty on purpose: the endpoint has no parameters, but the ValidationPipe only checks a query
// that has a class, so this is what turns an unknown parameter into a 400.
export class ListCantonsQuery {}
