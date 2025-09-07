import { 
    ArrowLeftCircle, 
    ArrowRightCircle, 
    Baby, 
    BarChart, 
    BookA, 
    Box, 
    Boxes, 
    BugPlay, 
    Building2, 
    Captions, 
    Car, 
    Check, 
    CheckCircle2, 
    Cog, 
    Contact, 
    Cookie, 
    Copy, 
    CopyPlusIcon, 
    CreditCard, 
    Delete, 
    Diamond, 
    Dog, 
    Eclipse, 
    Gamepad2, 
    Heart, 
    Home, 
    House, 
    IterationCcw, 
    LogIn, 
    LogOut, 
    LucideCreditCard, 
    Map, 
    MapPinHouse, 
    Menu, 
    MessageCircle, 
    MessageSquare, 
    PcCase, 
    Pen, 
    Pin, 
    Plus, 
    Save, 
    Send, 
    Settings2, 
    Sheet, 
    ShoppingBag, 
    SquareRoundCorner, 
    Store, 
    User2, 
    UserPlus, 
    Users2, 
    Wallet, X } from "lucide-react";
import type { IconType } from "../../type/ui/icons";

interface Props {
    type: IconType;
    size?: number;
}

export default function IconHandler({ type, size=24 }: Props) {

    return type === 'user' ? <User2 size={size} />
    : type === 'users' ? <Users2 size={size} />
    : type === 'dashboard' ? <BarChart size={size} />
    : type === 'profile' ? <User2 size={size} />
    : type === 'wallet' ? <Wallet size={size} />
    : type === 'contact' ? <Contact size={size} />
    : type === 'address' ? <Pin size={size} />
    : type === 'country' ? <Eclipse size={size} />
    : type === 'state' ? <MapPinHouse size={size} />
    : type === 'region' ? <Map size={size} />
    : type === 'city' ? <Building2 size={size} />
    : type === 'geo' ? <Map size={size} />
    : type === 'payment-method' ? <LucideCreditCard size={size} />
    : type === 'subscription' ? <Captions size={size} />
    : type === 'subscription-by-user' ? <Captions size={size} />
    : type === 'subscription-payment' ? <Captions size={size} />
    : type === 'settings' ? <Settings2 size={size} />
    : type === 'create' ? <Plus size={size} />
    : type === 'edit' ? <Pen size={size} />
    : type === 'delete' ? <Delete size={size} />
    : type === 'save' ? <Save size={size} />
    : type === 'cancel' ? <X size={size} />
    : type === 'close' ? <X size={size} />
    : type === 'back' ? <ArrowLeftCircle size={size} />
    : type === 'next' ? <ArrowRightCircle size={size} />
    : type === 'logout' ? <LogOut size={size} />
    : type === 'login' ? <LogIn size={size} />
    : type === 'register' ? <UserPlus size={size} />
    : type === 'restore' ? <Sheet size={size} />
    : type === 'restore-password' ? <Sheet size={size} />
    : type === 'send' ? <Send size={size} />
    : type === 'verify' ? <Plus size={size} />
    : type === 'reload' ? <IterationCcw size={size} />
    : type === 'copy' ? <Copy size={size} />
    : type === 'check' ? <Check size={size} />
    : type === 'check-circle' ? <CheckCircle2 size={size} />
    : type === 'home' ? <Home size={size} />
    : type === 'menu' ? <Menu size={size} /> 
    : type === 'email' ? <User2 size={size} /> 
    : type === 'reference' ? <Box size={size} /> 
    : type === 'password' ? <SquareRoundCorner size={size} /> 
    : type === 'buy' ? <BugPlay size={size} /> 
    : type === 'category' ? <Boxes size={size} /> 
    : type === 'coment' ? <MessageCircle size={size} /> 
    : type === 'coupon' ? <CopyPlusIcon size={size} /> 
    : type === 'market' ? <ShoppingBag size={size} /> 
    : type === 'marketplace' ? <SquareRoundCorner size={size} /> 
    : type === 'product' ? <Box size={size} /> 
    : type === 'review' ? <MessageSquare size={size} /> 
    : type === 'seller' ? <UserPlus size={size} /> 
    : type === 'shop' ? <Store size={size} /> 
    : type === 'store' ? <Store size={size} /> 
    : type === 'transaction' ? <CreditCard size={size} /> 
    : type === 'plus' ? <Plus size={size} /> 
    : type === 'baby' ? <Baby size={size} /> 
    : type === 'book' ? <BookA size={size} /> 
    : type === 'car' ? <Car size={size} /> 
    : type === 'cog' ? <Cog size={size} /> 
    : type === 'cook' ? <Cookie size={size} /> 
    : type === 'diamond' ? <Diamond size={size} /> 
    : type === 'dog' ? <Dog size={size} /> 
    : type === 'game' ? <Gamepad2 size={size} /> 
    : type === 'heart' ? <Heart size={size} /> 
    : type === 'house' ? <House size={size} /> 
    : type === 'moda' ? <Plus size={size} /> 
    : type === 'pc' ? <PcCase size={size} /> 
    : <></>
}
