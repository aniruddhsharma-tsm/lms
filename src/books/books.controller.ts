// src/books/books.controller.ts
import { Controller, Get, Post, Body, Patch, Param, Delete, UseGuards, ParseIntPipe, Req } from '@nestjs/common';
import { BooksService } from './books.service';
import { CreateBookDto } from './dto/create-book.dto';
import { UpdateBookDto } from './dto/update-book.dto';
import { JwtAuthGuard } from '../auth/guards/jwt-auth/jwt-auth.guard'; // 1. The "Lock"
import { RolesGuard } from '../auth/guards/roles/roles.guard';     // 2. The "Bouncer"
import { Roles } from '../common/decorators/roles.decorator'; // 3. The "VIP List"
import { UserRole } from '../users/enums/roles.enum';
import { BorrowService } from '../borrow/borrow.service';


// NestJS Guards – Authentication vs Authorization
// 1️⃣ JwtAuthGuard – Authentication

// Purpose: Verify who the user is.

// How it works:

// Inherits from Nest’s AuthGuard('jwt').

// Reads JWT from request (header/cookie).

// Validates token using JwtStrategy (Passport handles verification).

// Attaches req.user if valid.

// Automatically throws UnauthorizedException if invalid.

// When to use: Protect routes that require a logged-in user.

// Key terms:

// AuthGuard('jwt') → built-in Passport guard for JWT.

// @UseGuards(JwtAuthGuard) → attach guard to route/controller.

// Story version:

// “JwtAuthGuard is the identity check. It makes sure the person entering the system is really who they say they are.”

// 2️⃣ RolesGuard – Authorization (Role-Based Access)

// Purpose: Check what the user is allowed to do.

// How it works:

// Custom guard that implements CanActivate.

// Reads the required roles from @Roles() decorator using Reflector (SetMetadata).

// Checks req.user.role (attached by JwtAuthGuard).

// Returns true if user has access, else false → throws ForbiddenException.

// When to use: Protect routes that require specific roles, e.g., admin, librarian.

// Key terms:

// @Roles(UserRole.LIBRARIAN) → sets required roles metadata.

// Reflector.getAllAndOverride('roles', [...]) → reads role metadata in guard.

// CanActivate → interface that custom guards implement.

// Story version:

// “RolesGuard is the permission check. Even if you are logged in, you can only enter rooms your role allows.”

// 3️⃣ How they work together

// @UseGuards(JwtAuthGuard, RolesGuard) → executed in order.

// JwtAuthGuard → validates identity and attaches req.user.

// RolesGuard → checks req.user.role against route metadata.

// Result: Only authenticated users with the right role can access the route.

// Story version:

// “First, JwtAuthGuard checks your ID. Then RolesGuard checks if your key opens the room. Both must pass to enter.”

// | Guard        | Type               | Purpose                          | Key Terms                                       | When to Use                   |
// | ------------ | ------------------ | -------------------------------- | ----------------------------------------------- | ----------------------------- |
// | JwtAuthGuard | Built-in AuthGuard | Authentication (who the user is) | `@UseGuards`, `AuthGuard('jwt')`, `JwtStrategy` | Routes that require login     |
// | RolesGuard   | Custom CanActivate | Authorization (what user can do) | `@Roles()`, `Reflector`, `CanActivate`          | Routes with role-based access |



// ✅ Tip for interview:
// You can say:

// “Authentication = identity check (JwtAuthGuard), Authorization = permission check (RolesGuard with roles metadata). They run together using @UseGuards for secure, role-based routes.”


@Controller('books')
@UseGuards(JwtAuthGuard) // 4. ALL routes in this controller require login because every one need the token and token is generated after login 
export class BooksController {
  constructor(private readonly booksService: BooksService,
    private readonly borrowService: BorrowService, //Inject BorrowService
  ) {}

  // --- LIBRARIAN ONLY ---
  @Post()
  @UseGuards(RolesGuard)      // 5. Use the "Bouncer"
  //Run it compile time -> Roles class have setmeta data which take parameter as User.Libranian and fill it later which is UserRole.LIBRARIAN and assign it key roles
   
  @Roles(UserRole.LIBRARIAN)  // 6. Set "VIP List": Only Librarians., //  @ROles decorator is just a decorator, not a guard. Its job is to attach metadata to the route — basically saying:“This route can only be accessed by users with these roles.”. 
      // Story for interview:

        //“A decorator in NestJS is a function that adds metadata to a class, method, or property. For example, @Roles() attaches allowed roles to a route. We use ...roles (spread operator) so that the decorator can accept multiple roles at once, collecting them into an array that the guard later reads to allow or deny access.”
        //ou can name your decorator anything, for example @Rule, @Permission, or @AccessLevel. The important part is what it does under the hood, not the name.

          // Example using @Rule instead of @Roles:

          // // rule.decorator.ts
          // import { SetMetadata } from '@nestjs/common';
          // import { UserRole } from './roles.enum';

          // export const Rule = (...roles: UserRole[]) => SetMetadata('roles', roles);


          // Then in your controller:

          // @Rule(UserRole.LIBRARIAN)
          // create(@Body() createBookDto: CreateBookDto) {
          //   return this.booksService.create(createBookDto);
          // }


          // Explanation:

          // @Rule works exactly like @Roles.

          // It sets metadata key 'roles' with an array of roles.

          // The RolesGuard (or any custom guard) still reads the metadata using Reflector and checks access.

          // 🔑 Key idea: decorator name is just a label. What matters is the metadata you attach and how your guard reads it.

          // If you want, I can also show how to rewrite RolesGuard to use @Rule instead so the whole flow works seamlessly.

  create(@Body() createBookDto: CreateBookDto,@Req() req:any ) {
    return this.booksService.create(createBookDto,req.user);
  }

//Explanation:
//   You are asking for an explanation of how the @UseGuards(RolesGuard) and @Roles(UserRole.LIBRARIAN) decorators work together to protect a NestJS route, specifically showing how the Reflector links them.

// Here is the step-by-step connection:

// 1. Defining the Metadata (@Roles)
// TypeScript

// @Roles(UserRole.LIBRARIAN)  // 6. Set "VIP List": Only Librarians
// Your custom @Roles() decorator (which internally uses NestJS's @SetMetadata()) is responsible for attaching metadata to the create method.

// This decorator uses your defined key, ROLES_KEY, to store the array of required roles ([UserRole.LIBRARIAN]) on the route handler's metadata object.

// Think of this as attaching a "VIP List" sticker to the door of the create function, labeled with the access rule.

// 2. Activating the Gatekeeper (@UseGuards)
// TypeScript

// @UseGuards(RolesGuard)      // 5. Use the "Bouncer"
// @Post()
// // ...
// create(@Body() createBookDto: CreateBookDto) { ... }
// The @UseGuards(RolesGuard) decorator tells NestJS, "Before executing this create method, run the logic inside the RolesGuard." The RolesGuard acts as the Gatekeeper or Bouncer for the route.

// 3. Reading the Metadata (Reflector)
// Inside the RolesGuard, the following line is executed:

// TypeScript

// // Inside RolesGuard's canActivate()
// const requiredRoles = this.reflector.getAllAndOverride<UserRole[]>(
//   ROLES_KEY,
//   [context.getHandler(), context.getClass()]
// );
// This is the linkage point:

// The context.getHandler() provides a reference to the create method.

// The Reflector service uses the ROLES_KEY to query the metadata attached to the create method.

// It finds the metadata set by your @Roles() decorator and returns the required array: [UserRole.LIBRARIAN].

// 4. Authorization Check
// With the required roles retrieved (requiredRoles = [UserRole.LIBRARIAN]), the Guard proceeds to check the authenticated user's role:

// TypeScript

// // Get the user object (e.g., from an upstream JwtAuthGuard)
// const { user } = context.switchToHttp().getRequest(); 

// // Compare user's role against required roles
// return requiredRoles.some((role) => user.role === role);
// If the user object contains user.role as UserRole.LIBRARIAN, the expression is true, the canActivate method returns true, and access is granted to the create method. If the user's role is anything else (e.g., UserRole.USER), the method returns false, and NestJS responds with a 403 Forbidden error.

// Summary Flow
// @Roles(...) ➡️ Attaches required roles to the route's metadata using ROLES_KEY.

// @UseGuards(...) ➡️ Executes the RolesGuard before the route logic.

// Reflector ➡️ Reads the required roles from the route's metadata using ROLES_KEY.

// Guard Logic ➡️ Compares the user's role to the required roles.

  // --- ALL LOGGED-IN USERS ---
  
  
  @Get()
  findAll() {
    // No @Roles() decorator, so RolesGuard allows it.
    return this.booksService.findAll();
  }

  // --- ALL LOGGED-IN USERS ---
  @Get(':id')
  findOne(@Param('id', ParseIntPipe) id: number) {
    return this.booksService.findOne(id);
  }

  // --- LIBRARIAN ONLY ---
  @Patch(':id')
  @UseGuards(RolesGuard)
  @Roles(UserRole.LIBRARIAN)
  update(@Param('id', ParseIntPipe) id: number, @Body() updateBookDto: UpdateBookDto,@Req() req:any) {
    return this.booksService.update(id, updateBookDto,req.user);
  }

  // --- LIBRARIAN ONLY ---
  @Delete(':id')
  @UseGuards(RolesGuard)
  @Roles(UserRole.LIBRARIAN)
  remove(@Param('id', ParseIntPipe) id: number,@Req() req:any) {
    return this.booksService.remove(id,req.user);
  }
  // --- NEW ENDPOINT: BORROW BOOK ---
  // Only Members can borrow. Librarians can manage, but Members use.

  @Post(':id/borrow')
  @UseGuards(RolesGuard)
  @Roles(UserRole.MEMBER)
  borrowBook(@Param('id', ParseIntPipe) id: number, @Req() req: any) {
    const user = req.user; // Get user from the token (attached by JwtAuthGuard)
    return this.borrowService.borrowBook(id, user);
  }

  // --- NEW ENDPOINT: RETURN BOOK ---
  @Post(':id/return')
  @UseGuards(RolesGuard)
  @Roles(UserRole.MEMBER)
  returnBook(@Param('id', ParseIntPipe) id: number, @Req() req: any) {
    const user = req.user;
    return this.borrowService.returnBook(id, user);
  }

}